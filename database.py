# -*- coding: utf-8 -*-
"""
Created on Thu Nov 27 04:02:54 2025

@author: User
"""

from models import db

def init_db(app):
    with app.app_context():
        db.create_all()
