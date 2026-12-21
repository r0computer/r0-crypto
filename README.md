# @r0computer/crypto

Small cryptography helpers for browsers and Node.js, built on Web Crypto: ASN.1 parsing, PEM and DER conversion,
canonical JSON, Merkle tree proofs, hashing and signature checks, and byte encodings.

r0 uses it inside its attestation and provenance verifiers.

## Install

```sh
npm install @r0computer/crypto
```

## Quick start

```js
import { toDER, ASN1Obj, sha256, importKey, verifySignature, Uint8ArrayToHex } from '@r0computer/crypto';

const der = toDER(certificatePem);           // PEM -> DER bytes
const cert = ASN1Obj.parseBuffer(der);        // walk the ASN.1 structure
console.log(Uint8ArrayToHex(await sha256(der)));

const key = await importKey('ecdsa', 'ecdsa-sha2-nistp256', publicKeyPem);
const ok = await verifySignature(key, signedBytes, signatureBytes);
```

## API

- ASN.1: `ASN1Obj`, tag and length helpers, `ASN1ParseError`.
- PEM: `toDER`, `fromDER`.
- Hashing and keys: `getSubtle`, `setSubtle`, `digest`, `sha256`, `importKey`, `verifySignature`.
- Merkle trees (RFC 6962): `hashLeaf`, `hashChildren`, `rootHash`, `verifyInclusionProof`, `verifyConsistencyProof`.
- Canonical JSON: `canonicalizeJCS` (RFC 8785), `canonicalizeOLPC`.
- Encodings: base64, base64url, hex and UTF-8 converters.
- `@r0computer/crypto/noble`: an Ed25519 fallback for platforms whose Web Crypto lacks it.

## Security notes

- Signature checks return `false` on a bad signature; treat anything but `true` as a failure.
- The ASN.1 parser is for verifying data you then check cryptographically; do not trust parsed fields on their own.

## Licence

Apache-2.0 (see LICENSE). Modified by r0, 2026; the original copyright notices are kept.
