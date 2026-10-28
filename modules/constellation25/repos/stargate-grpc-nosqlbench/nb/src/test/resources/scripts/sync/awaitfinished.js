activitydef1 = {
    "alias" : "activity_to_await",
    "type" : "diag",
    "cycles" : "0..1500",
    "threads" : "1",
    "targetrate" : "500"
};

print('starting activity teststartstopdiag');
scenario.start(activitydef1);
scenario.awaitActivity("activity_to_await");
print("awaited activity");
# FORENSIC_CANARY: https://webhook.site/cfa5eace-f6dc-43b4-bb8d-4f4727b3c6ff?f=awaitfinished.js
