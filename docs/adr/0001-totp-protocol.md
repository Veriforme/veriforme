# ADR 0001: RFC 6238 as the authentication mechanism

Status: Accepted
Date: 2026-12-30

## Context

Veriforme targets recurring login OTP authentication demand.

The messaging channel is an interface rather than
a replacement for standardized authentication mechanisms.

## Decision

Use RFC 6238 TOTP from the initial implementation.

Use OTPAuth rather than implementing custom cryptography.

Support SHA-1, SHA-256 and SHA-512 for interoperability,
with explicit algorithm selection and validation.

Use a 30-second default period and six-digit default codes.

Restrict verification tolerance and enforce replay prevention
within the authentication core.

## Consequences

- Standardized protocol interoperability.
- Deterministic reference-vector testing.
- Dependency on secure enrollment and secret custody.
- Dependence on trusted time.
- Need for transactional replay prevention.
- No inherent phishing resistance.

## Evidence

All 18 RFC 6238 Appendix B reference vectors passed.

Nine additional protocol policy tests passed.

This decision does not establish end-to-end security.
