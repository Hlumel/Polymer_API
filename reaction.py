# -*- coding: utf-8 -*-
"""
Created on Thu Nov 27 04:03:58 2025

@author: User
"""

def is_reactive_pair(a, b):
    return a != b and a.lower() == b.lower()


def react_polymer(polymer):
    stack = []
    reactions = 0

    for ch in polymer:
        if stack and is_reactive_pair(stack[-1], ch):
            stack.pop()
            reactions += 1
        else:
            stack.append(ch)

    return "".join(stack), reactions
