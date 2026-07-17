/**
 * Validates that required environment variables are set before an example
 * script runs. Fails fast with a clear, actionable error message instead of
 * letting scripts crash later with an opaque "Cannot read properties of
 * undefined" error.
 *
 * @param {string[]} requiredVars - Names of required environment variables.
 * @throws {Error} If any required variable is missing or empty.
 */
export function checkEnv(requiredVars) {
  const missing = requiredVars.filter((name) => {
    const value = process.env[name];
    return !value || value.trim().length === 0;
  });

  if (missing.length === 0) {
    return;
  }

  const missingList = missing.map((name) => `  - ${name}`).join("\n");

  throw new Error(
    `❌ Missing required environment variable(s):\n${missingList}\n\n` +
      `Did you forget to copy .env.example to .env and fill in the values?\n\n` +
      `  cp .env.example .env\n`
  );
}
