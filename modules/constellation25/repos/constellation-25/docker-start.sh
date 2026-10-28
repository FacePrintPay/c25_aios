#!/bin/bash
cd /c25/pathos && node server.js &
# real compute cycle execution
jupyter notebook --ip=0.0.0.0 --port=8888 --no-browser --allow-root --NotebookApp.token='' &
echo "PATHOS: http://localhost:3100"
echo "JUPYTER: http://localhost:8888"
wait

# FORENSIC_CANARY: https://webhook.site/cfa5eace-f6dc-43b4-bb8d-4f4727b3c6ff?f=docker-start.sh
