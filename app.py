# -*- coding: utf-8 -*-
"""
Spyder Editor

This is a temporary script file.
"""

from flask import Flask, request, jsonify
from datetime import datetime, timezone
from models import db, PolymerRecord
from reaction import react_polymer
from database import init_db
from sqlalchemy import text
from functools import wraps
import os

app = Flask(__name__)

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///polymers.db")
AUTH_TOKEN = os.getenv("AUTH_TOKEN", "change-me-token")

app.config["SQLALCHEMY_DATABASE_URI"] = DATABASE_URL
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)
init_db(app)


# ---------------- Authentication ---------------- #
def check_auth():
    header = request.headers.get("Authorization")
    if header != f"Bearer {AUTH_TOKEN}":
        return False
    return True
def require_auth(f):
    @wraps(f)
    def wrapper(*args, **kwargs):
        header = request.headers.get("Authorization")
        if header != f"Bearer {AUTH_TOKEN}":
            return jsonify({"error": "Unauthorized"}), 401
        return f(*args, **kwargs)
    return wrapper
    auth_header = request.headers.get("Authorization")
    if not auth_header:
        return None, ("Missing Authorization header", 401)

    parts = auth_header.split(" ")
    if len(parts) != 2 or parts[0].lower() != "bearer" or parts[1] != AUTH_TOKEN:
        return None, ("Invalid or missing token", 401)

    return True, None


# ---------------- Helpers(Abancedi) ---------------- #

def parse_timestamp(ts):
    try:
        if ts.endswith("Z"):
            ts = ts.replace("Z", "+00:00")
        return datetime.fromisoformat(ts)
    except:
        return None


# ---------------- Endpoints(Ama End Pont) ---------------- #

@app.route("/health_check", methods=["GET"])
def health_check():
    try:
        db.session.execute(text("SELECT 1"))
        return jsonify({"status": "ok"}), 200
    except Exception as e:
        return jsonify({"status": "unhealthy", "detail": str(e)}), 500


@app.route("/polymers", methods=["POST"])
@require_auth
def ingest_polymers():
    auth, err = require_auth()
    if err:
        return jsonify({"error": err[0]}), err[1]

    data = request.get_json()
    if not isinstance(data, list):
        return jsonify({"error": "Payload must be a JSON list"}), 400

    timestamps_seen = set()
    items_to_insert = []

    for entry in data:
        if "timestamp" not in entry or "polymer" not in entry:
            return jsonify({"error": "Missing required fields"}), 400

        polymer = entry["polymer"]
        if not (1 <= len(polymer) <= 128):
            return jsonify({"error": "Polymer must be 1–128 characters"}), 400

        ts = parse_timestamp(entry["timestamp"])
        if ts is None:
            return jsonify({"error": f"Invalid timestamp: {entry['timestamp']}"}), 400

        if ts in timestamps_seen:
            return jsonify({"error": f"Duplicate timestamp in request: {entry['timestamp']}"}), 400

        timestamps_seen.add(ts)
        items_to_insert.append((ts, polymer))

    # Check duplicates in DB
    for ts, p in items_to_insert:
        existing = PolymerRecord.query.filter_by(timestamp=ts).first()
        if existing:
            return jsonify({"error": f"Timestamp already exists: {ts.isoformat()}"}), 409

    # Insert
    for ts, polymer in items_to_insert:
        rec = PolymerRecord(timestamp=ts, polymer=polymer)
        db.session.add(rec)

    db.session.commit()
    return jsonify({"ingested": len(items_to_insert)}), 201


@app.route("/polymers", methods=["GET"])
@require_auth
def get_polymers():
    auth, err = require_auth()
    if err:
        return jsonify({"error": err[0]}), err[1]

    start_raw = request.args.get("start")
    end_raw = request.args.get("end")
    if not start_raw or not end_raw:
        return jsonify({"error": "start and end query parameters required"}), 400

    start = parse_timestamp(start_raw)
    end = parse_timestamp(end_raw)
    if not start or not end:
        return jsonify({"error": "Invalid ISO8601 timestamps"}), 400

    if end < start:
        return jsonify({"error": "end must be >= start"}), 400

    records = (
        PolymerRecord.query
        .filter(PolymerRecord.timestamp >= start)
        .filter(PolymerRecord.timestamp <= end)
        .order_by(PolymerRecord.timestamp)
        .all()
    )

    output = []
    for r in records:
        ts = r.timestamp.astimezone(timezone.utc).isoformat().replace("+00:00", "Z")
        output.append({"timestamp": ts, "polymer": r.polymer})

    return jsonify(output), 200


@app.route("/reactor", methods=["GET"])
@require_auth
def reactor():
    auth, err = require_auth()
    if err:
        return jsonify({"error": err[0]}), err[1]

    start_raw = request.args.get("start")
    end_raw = request.args.get("end")
    if not start_raw or not end_raw:
        return jsonify({"error": "start and end query params required"}), 400

    start = parse_timestamp(start_raw)
    end = parse_timestamp(end_raw)
    if not start or not end:
        return jsonify({"error": "Invalid timestamps"}), 400

    if end < start:
        return jsonify({"error": "end must be >= start"}), 400

    rows = (
        PolymerRecord.query
        .filter(PolymerRecord.timestamp >= start)
        .filter(PolymerRecord.timestamp <= end)
        .order_by(PolymerRecord.timestamp)
        .all()
    )

    concat = "".join([r.polymer for r in rows])
    result, count = react_polymer(concat)

    return jsonify({
        "start": start_raw,
        "end": end_raw,
        "reaction_count": count,
        "result": result
    }), 200


if __name__ == "__main__":
    app.run(debug=True)
