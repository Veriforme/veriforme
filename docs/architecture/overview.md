# Veriforme Architecture

Status: Proposed architecture
Implementation baseline: RFC 6238 protocol component

## Product objective

Veriforme provides login OTP authentication infrastructure
through user-initiated WhatsApp interactions.

TOTP is the underlying mechanism from day one.
The commercial objective is reducing authentication cost
and friction compared with existing OTP delivery methods.

Economic advantages remain hypotheses until measured.

## Architecture principles

- Modular monolith before distributed services.
- Established cryptographic libraries.
- Explicit trust boundaries.
- Least-privilege access.
- Tenant isolation.
- No unsolicited authentication messages.
- No production security claims without supporting evidence.

## Components

| Component | Responsibility | Status |
|---|---|---|
| Protocol | RFC 6238 generation and verification | Implemented and tested |
| Core | Challenges, authorization, replay prevention | Planned |
| WhatsApp | Inbound messaging and webhook validation | Planned |
| Vault | Controlled secret custody | Planned |
| SDK | Developer integration | Planned |
| API | Integration and orchestration | Planned |
| PostgreSQL | Metadata and authentication state | Planned |
| OpenBao | Isolated secret custody | Planned |
| Auth0 | Identity platform integration | Planned |
| Okta | Identity platform integration | Planned |

## Secret custody

TOTP secrets must not be stored in plaintext in PostgreSQL.

The database should retain opaque references to secrets
managed within the dedicated custody boundary.

Secret access must be authenticated, authorized, scoped
and auditable without logging secret material.

## Authentication lifecycle

1. An application establishes an authentication challenge.
2. The user initiates a WhatsApp interaction.
3. The adapter validates the inbound webhook.
4. The core validates identity, tenant and challenge binding.
5. Authorized TOTP generation or verification is performed.
6. Applicable replay prevention and challenge consumption
   controls are atomically enforced.
7. A challenge-bound result is delivered through an approved flow.
8. The relying party completes authentication.

A verification result must not indicate success before the
applicable replay and challenge consumption transaction commits.

The responsibilities of the TOTP generator and verifier
must be specified separately for each integration.

Exact enrollment, delivery and integration contracts
require separate protocol specifications.

## Recovery

Application-issued recovery code custody is distinct from
recovery of the Veriforme account or vault itself.

Both require separate threat models and authorization policies.

## Limitations

RFC conformance does not establish production security,
phishing resistance, regulatory compliance or independent
security certification.

WhatsApp delivery policies, pricing and marketplace
eligibility remain subject to validation.
