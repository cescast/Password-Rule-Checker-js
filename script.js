function hasMinimumLength(password) {
  return password.length >= 8;
}

function hasNumber(password) {
  return /\d/.test(password);
}

function hasUppercaseLetter(password) {
  return /\p{Lu}/u.test(password);
}

function getFailedRules(password) {
  const failedRules = [];

  if (!hasMinimumLength(password)) {
    failedRules.push("minimum length");
  }
  if (!hasNumber(password)) {
    failedRules.push("number");
  }
  if (!hasUppercaseLetter(password)) {
    failedRules.push("uppercase letter");
  }

  return failedRules;
}

function validatePassword(password) {
  const failedRules = getFailedRules(password);
  const valid = failedRules.length === 0;

  if (valid) {
    return `valid: ${valid}`;
  } else {
    return `valid: ${valid}, failedRules: ${failedRules}`;
  }
}
