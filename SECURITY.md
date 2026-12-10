# Security policy

Papertrade AI lets AI assistants place real trades, so security reports get priority.

## Reporting a vulnerability

Report privately through [GitHub security advisories](https://github.com/nirholas/papertrade-ai/security/advisories/new). Do not open a public issue for a vulnerability.

Include what you found, how to reproduce it, and the impact. You will get an acknowledgement within 72 hours and a fix or mitigation plan within 14 days for confirmed issues.

## Scope

In scope:

- the hosted server at `papertrade-ai.ninabrekkerese.workers.dev` (OAuth, MCP, REST, connect and account pages);
- the `papertrade-ai` npm package and CLI;
- anything that lets a model, a third party or another user act outside the guardrails a wallet owner set, read or use another user's session key, or bypass preview-then-confirm.

Out of scope: the Papertrade exchange and its contracts (report those to Papertrade), denial of service by volume, and missing headers without a demonstrated impact.

## Design

The threat model and controls are documented in [docs/security.md](docs/security.md).

<!-- pq-crypto:start -->
## Cryptography and post-quantum readiness

Reviewed 2026-12-10 against NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA), NIST IR 8547 and NSA CNSA 2.0.

| Area | What this repository uses | Quantum status |
|---|---|---|
| Transport (Node.js) | TLS comes from the OpenSSL bundled with Node. `engines.node` is `^22.20.0 \|\| >=24.5.0`. | Node 22.20+ and 24.5+ bundle OpenSSL 3.5, which offers the hybrid X25519MLKEM768 key exchange (X25519 plus ML-KEM-768, FIPS 203) by default. Node 18 and 20 are end of life and bundle OpenSSL 3.0, which cannot negotiate it. |
| EVM keys | EVM accounts and transactions are signed with secp256k1 ECDSA. | Quantum-vulnerable, on the same IR 8547 dates as ECDSA. Only an Ethereum protocol change (for example account abstraction with a post-quantum verifier) can move account keys. |

Dates that apply: NIST IR 8547 (final, October 2026) deprecates quantum-vulnerable signatures and key establishment (RSA, ECDSA, EdDSA, ECDH) after 2030 and disallows them after 2035, and disallows 112-bit symmetric ciphers in 2030. CNSA 2.0 requires quantum-resistant algorithms in new US National Security System acquisitions from 2027-01-01. AES-256 and SHA-256 or stronger keep their security margin against quantum search.

Report a weakness in this section the same way as any other vulnerability. To re-run the scan: `node scripts/pq-scan.mjs <path-to-this-repo>` from [nirholas/three.ws](https://github.com/nirholas/three.ws).
<!-- pq-crypto:end -->
