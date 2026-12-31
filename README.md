# Veriforme

Open-source authentication infrastructure for
user-initiated WhatsApp interactions and standardized TOTP.

## Mission

Make login authentication more accessible without
requiring users to install a separate authenticator app.

## Project status

Veriforme is in early development.

The project currently provides an RFC 6238 TOTP
protocol component and its conformance tests.

It is not production-ready or independently security-audited.

| Component | Status |
|---|---|
| RFC 6238 TOTP | Implemented and tested |
| Inbound WhatsApp transport | Planned |
| Authentication challenge management | Planned |
| Replay prevention | Planned |
| Secret custody | Planned |
| Recovery-code management | Planned |
| Auth0 integration | Planned |
| Okta integration | Planned |
| Developer SDK | Planned |

## Getting started

Requirements:

- Node.js 24
- pnpm 12.31.0
- Git

Install and validate:

    pnpm install --frozen-lockfile
    pnpm validate

Run the RFC 6238 conformance tests:

    pnpm test:conformance

## Documentation

- [Architecture](docs/architecture/overview.md)
- [Threat model](docs/security/threat-model.md)
- [Architecture decisions](docs/adr)
- [Contributing](CONTRIBUTING.md)
- [Governance](GOVERNANCE.md)
- [Security policy](SECURITY.md)
- [Support](SUPPORT.md)
- [Engineering roadmap](https://github.com/Veriforme/veriforme/issues)

## Security

Do not use this development version for production
authentication or real customer credentials.

TOTP conformance does not establish end-to-end security,
phishing resistance or regulatory compliance.

## License

Apache License 2.0.

Copyright 2026 Winner Le Paradoxe Konou.

## Repository scope

This public repository contains open-source protocol
components and developer tooling.

The Veriforme hosted authentication service is developed
separately. Its production implementation is not part
of this repository.

Planned service capabilities do not imply that their
implementations will be released under Apache 2.0.

Usage feedback and bug reports are welcome.
Active recruitment of code contributors is currently paused.
