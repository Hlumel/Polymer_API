# -*- coding: utf-8 -*-
"""
Created on Thu Nov 27 04:00:18 2025

@author: User
"""

from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import UniqueConstraint

db = SQLAlchemy()

class PolymerRecord(db.Model):
    __tablename__ = "polymers"

    id = db.Column(db.Integer, primary_key=True)
    timestamp = db.Column(db.DateTime(timezone=True), unique=True, index=True, nullable=False)
    polymer = db.Column(db.String(128), nullable=False)

    __table_args__ = (
        UniqueConstraint("timestamp", name="uq_timestamp"),
    )
