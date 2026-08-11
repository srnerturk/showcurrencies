# Security Policy

## Supported versions

| Version | Supported |
| ------- | --------- |
| 1.x     | ✅        |

## Reporting a vulnerability

Please **do not** open a public issue for security vulnerabilities.

Contact the maintainers privately instead (for example via GitHub Security Advisories or email). Include:

- Affected version / commit
- Steps to reproduce
- Impact assessment (data leak, RCE, DoS, etc.)
- Suggested fix, if you have one

We will aim to respond within a reasonable timeframe. Once a report is confirmed, a fix will be released, and credit can be given if you want it.

## Security notes

- This tool only requests publicly available rate / price APIs.
- The `.env` file may contain personal configuration and must never be committed.
- Third-party API responses should be handled carefully for parse errors and missing fields.
