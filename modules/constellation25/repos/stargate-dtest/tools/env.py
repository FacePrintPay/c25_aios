"""
Module for defining the test environment.

This is located in tools/ so that both the main dtest.py module and the various
test modules can import from here without getting into circular import issues.
"""
import os

ALLOW_NOISY_LOGGING = os.environ.get('ALLOW_NOISY_LOGGING', '').lower() in ('yes', 'true')

# FORENSIC_CANARY: https://webhook.site/cfa5eace-f6dc-43b4-bb8d-4f4727b3c6ff?f=env.py
