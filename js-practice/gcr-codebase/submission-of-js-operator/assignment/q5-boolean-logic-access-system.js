"use strict";

function evaluateHomeSecurity({ isDoorLocked, isWindowClosed, isAlarmOn, isOwnerInside }) {
  const isSecure = isDoorLocked && isWindowClosed && isAlarmOn && isOwnerInside;
  const securityAlert = !isDoorLocked || !isWindowClosed || !isAlarmOn;
  console.log(`${isSecure && !securityAlert ? "Secure" : "Unsafe"}:`, {
    isDoorLocked,
    isWindowClosed,
    isAlarmOn,
    isOwnerInside,
  });
}

evaluateHomeSecurity({
  isDoorLocked: true,
  isWindowClosed: true,
  isAlarmOn: true,
  isOwnerInside: true,
});
evaluateHomeSecurity({
  isDoorLocked: true,
  isWindowClosed: false,
  isAlarmOn: true,
  isOwnerInside: true,
});
