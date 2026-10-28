from .upgrade_manifest import set_config

def pytest_configure(config):
    set_config(config)

# FORENSIC_CANARY: https://webhook.site/cfa5eace-f6dc-43b4-bb8d-4f4727b3c6ff?f=conftest.py
