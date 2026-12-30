import { describe, expect, it } from "vitest";

import {
  generateTotp,
  verifyTotp,
  generateTotpSecret
} from "../../packages/protocol/src/index.js";

import type {
  TotpAlgorithm
} from "../../packages/protocol/src/index.js";

const secrets: Record<TotpAlgorithm, string> = {
  SHA1:
    "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ",

  SHA256:
    "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQGEZA",

  SHA512:
    "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ" +
    "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ" +
    "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ" +
    "GEZDGNA"
};

const vectors = [
  [59, "94287082", "46119246", "90693936"],
  [1111111109, "07081804", "68084774", "25091201"],
  [1111111111, "14050471", "67062674", "99943326"],
  [1234567890, "89005924", "91819424", "93441116"],
  [2000000000, "69279037", "90698825", "38618901"],
  [20000000000, "65353130", "77737706", "47863826"]
] as const;

const algorithms = [
  "SHA1",
  "SHA256",
  "SHA512"
] as const;

describe("RFC 6238 Appendix B", () => {
  for (const vector of vectors) {
    const [timestamp, ...expected] = vector;

    algorithms.forEach((algorithm, index) => {
      it(`${algorithm} at Unix time ${timestamp}`, () => {
        const config = {
          secretBase32: secrets[algorithm],
          algorithm,
          digits: 8 as const,
          period: 30
        };

        const token = generateTotp(
          config,
          timestamp * 1000
        );

        expect(token).toBe(expected[index]);

        expect(
          verifyTotp(config, token, timestamp * 1000)
        ).toBe(0);
      });
    });
  }
});

describe("Veriforme TOTP security policies", () => {
  const config = {
    secretBase32: secrets.SHA1
  };

  it("generates six digits by default", () => {
    expect(generateTotp(config, 59000)).toBe("287082");
  });

  it("rejects incorrect tokens", () => {
    expect(verifyTotp(config, "000000", 59000)).toBeNull();
  });

  it("rejects malformed tokens", () => {
    expect(verifyTotp(config, "abcdef", 59000)).toBeNull();
    expect(verifyTotp(config, "12345", 59000)).toBeNull();
    expect(verifyTotp(config, "1234567", 59000)).toBeNull();
  });

  it("rejects an expired time-step by default", () => {
    const token = generateTotp(config, 59000);

    expect(verifyTotp(config, token, 60000)).toBeNull();
  });

  it("supports explicit adjacent-step tolerance", () => {
    const token = generateTotp(config, 59000);

    expect(verifyTotp(config, token, 60000, 1)).toBe(-1);
  });

  it("rejects invalid timestamps", () => {
    expect(() => generateTotp(config, -1)).toThrow();
    expect(() => generateTotp(config, NaN)).toThrow();
    expect(() => generateTotp(config, Infinity)).toThrow();
  });

  it("rejects invalid Base32 secrets", () => {
    expect(() => generateTotp({
      secretBase32: "INVALID!"
    })).toThrow();
  });

  it("rejects undersized secrets", () => {
    expect(() => generateTotp({
      secretBase32: "MZXW6"
    })).toThrow();
  });

  it("generates independent random secrets", () => {
    const first = generateTotpSecret();
    const second = generateTotpSecret();

    expect(first).not.toBe(second);
    expect(first).toMatch(/^[A-Z2-7]+$/);
    expect(first.length).toBe(52);
  });
});
