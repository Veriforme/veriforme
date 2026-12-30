import { Secret, TOTP } from "otpauth";

export type TotpAlgorithm =
  | "SHA1"
  | "SHA256"
  | "SHA512";

export interface TotpConfig {
  secretBase32: string;
  algorithm?: TotpAlgorithm;
  digits?: 6 | 8;
  period?: number;
}

function createTotp(config: TotpConfig): TOTP {
  const algorithm = config.algorithm ?? "SHA1";
  const digits = config.digits ?? 6;
  const period = config.period ?? 30;

  if (!["SHA1", "SHA256", "SHA512"].includes(algorithm)) {
    throw new Error("Unsupported TOTP algorithm");
  }

  if (digits !== 6 && digits !== 8) {
    throw new Error("Unsupported TOTP digit count");
  }

  if (!Number.isSafeInteger(period) || period <= 0) {
    throw new Error("Invalid TOTP period");
  }

  if (!/^[A-Z2-7]+$/i.test(config.secretBase32)) {
    throw new Error("Invalid Base32 secret");
  }

  const secret = Secret.fromBase32(config.secretBase32);

  if (secret.bytes.length < 16) {
    throw new Error("TOTP secret must contain at least 128 bits");
  }

  return new TOTP({
    algorithm,
    digits,
    period,
    secret
  });
}

function validateTimestamp(timestampMs: number): void {
  if (
    !Number.isSafeInteger(timestampMs) ||
    timestampMs < 0
  ) {
    throw new Error("Invalid timestamp");
  }
}

export function generateTotp(
  config: TotpConfig,
  timestampMs: number = Date.now()
): string {
  validateTimestamp(timestampMs);

  return createTotp(config).generate({
    timestamp: timestampMs
  });
}

export function verifyTotp(
  config: TotpConfig,
  token: string,
  timestampMs: number = Date.now(),
  window: 0 | 1 = 0
): number | null {
  validateTimestamp(timestampMs);

  if (window !== 0 && window !== 1) {
    throw new Error("Invalid verification window");
  }

  const totp = createTotp(config);

  if (
    token.length !== totp.digits ||
    !/^[0-9]+$/.test(token)
  ) {
    return null;
  }

  return totp.validate({
    token,
    timestamp: timestampMs,
    window
  });
}

export function generateTotpSecret(): string {
  return new Secret({ size: 32 }).base32;
}
