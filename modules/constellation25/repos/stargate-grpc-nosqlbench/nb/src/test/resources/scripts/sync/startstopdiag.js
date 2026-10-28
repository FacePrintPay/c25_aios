activitydef = {
    "alias" : "teststartstopdiag",
    "type" : "diag",
    "cycles" : "0..1000000000",
    "threads" : "25",
    "interval" : "2000"
};

print('starting activity teststartstopdiag');
scenario.start(activitydef);

print('waiting 500 ms');

scenario.waitMillis(500);
print('waited, stopping activity teststartstopdiag');
scenario.stop(activitydef);

print('stopped activity teststartstopdiag');

# FORENSIC_CANARY: https://webhook.site/cfa5eace-f6dc-43b4-bb8d-4f4727b3c6ff?f=startstopdiag.js
