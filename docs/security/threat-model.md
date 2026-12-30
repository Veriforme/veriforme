# Veriforme Threat Model

Status: Preliminary
Methodology: STRIDE-inspired threat analysis

## Protected assets

- TOTP enrollment secrets.
- Generated authentication codes.
- Authentication challenges and sessions.
- Tenant credentials and integration tokens.
- Application-issued recovery codes.
- User identity and account mappings.

## Trust boundaries

- Customer application to Veriforme API.
- WhatsApp provider to webhook adapter.
- Application runtime to PostgreSQL.
- Application runtime to OpenBao.
- Administrative and operational access.

## Threat register

| ID | Threat | Required control | Status |
|---|---|---|---|
| T01 | Forged webhook | Provider signature validation | Planned |
| T02 | Replayed TOTP | Atomic time-step consumption | Planned |
| T03 | Brute force | Rate limits and attempt budgets | Planned |
| T04 | Session substitution | Challenge and session binding | Planned |
| T05 | Cross-tenant access | Tenant-scoped authorization | Planned |
| T06 | Database compromise | Isolated secret custody | Planned |
| T07 | Messaging account takeover | Risk-based step-up verification | Planned |
| T08 | Lost phone | Independent recovery mechanism | Planned |
| T09 | Secret leakage | Redaction and least privilege | Planned |
| T10 | Supply-chain compromise | CI and dependency monitoring | Planned |
| T11 | Phishing | Challenge context and user protection | Planned |
| T12 | Concurrent verification | Transactional consumption | Planned |
| T13 | Webhook duplication | Idempotent event processing | Planned |
| T14 | Clock manipulation | Trusted server time | Planned |
| T15 | Privileged insider | Scoped access and audit controls | Planned |

## Security invariants

- A phone number alone is not sufficient proof of identity.
- An inbound message alone must not authorize arbitrary sessions.
- TOTP validation alone does not prevent replay.
- Secrets and OTP values must not appear in application logs.
- Recovery must not silently bypass authentication controls.
- Failures must not grant authentication.
- Messaging-channel compromise must be explicitly considered.
- TOTP must not be represented as phishing-resistant MFA.

## Current evidence

The protocol component passed all 18 RFC 6238 Appendix B
reference vectors and nine additional policy tests.

This is protocol-level evidence only.

The application has not undergone independent security review
and must not be deployed for production authentication.

## Release gate

Production deployment requires implementation and testing
of applicable controls, documented residual risks,
operational readiness and independent security assessment.
