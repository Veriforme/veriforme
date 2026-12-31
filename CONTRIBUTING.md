# Contributing to Veriforme

We welcome contributions to Veriforme's open-source components.
Usage feedback and bug reports remain welcome.

## Getting started

Requirements:

- Node.js 24
- pnpm 12.31.0
- Git

Install and validate:

    pnpm install --frozen-lockfile
    pnpm validate

## Contribution workflow

1. Find or propose a GitHub issue.
2. Discuss major architectural changes before implementation.
3. Create a focused development branch.
4. Implement the change with tests.
5. Update relevant documentation.
6. Run the validation suite.
7. Submit a pull request.

## Engineering standards

- Preserve protocol interoperability.
- Use established cryptographic libraries.
- Use synthetic credentials in tests.
- Never commit secrets or customer information.
- Document security-sensitive decisions.
- Keep commits focused and meaningful.
- Avoid unsupported security and compliance claims.

## Developer Certificate of Origin

Contributions must comply with DCO version 1.1:

https://developercertificate.org/

Sign off commits using:

    git commit -s -m "type: description"

A sign-off does not transfer copyright ownership.

Contributors remain responsible for all submitted work,
including AI-assisted contributions.

## Security

Follow SECURITY.md for private vulnerability disclosure.

Do not report exploitable vulnerabilities in public issues.
