/** Shared guest password policy (register + reset). */
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;

/** Full-strength pattern: length + lower + upper + digit + special. */
export const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,128}$/;

export type PasswordRuleId = "length" | "lower" | "upper" | "digit" | "special";

export type PasswordRule = {
  id: PasswordRuleId;
  test: (value: string) => boolean;
};

export const PASSWORD_RULES: PasswordRule[] = [
  { id: "length", test: (v) => v.length >= PASSWORD_MIN && v.length <= PASSWORD_MAX },
  { id: "lower", test: (v) => /[a-z]/.test(v) },
  { id: "upper", test: (v) => /[A-Z]/.test(v) },
  { id: "digit", test: (v) => /\d/.test(v) },
  { id: "special", test: (v) => /[^A-Za-z0-9\s]/.test(v) },
];

export function passwordStrengthOk(value: string) {
  return PASSWORD_REGEX.test(value);
}

export function passwordRuleStates(value: string) {
  return PASSWORD_RULES.map((rule) => ({
    id: rule.id,
    ok: rule.test(value),
  }));
}
