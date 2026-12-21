// Modified by r0, 2026
export declare function subtleCryptoProxy(): Promise<SubtleCrypto>;
export declare function withEd25519Fallback(subtle: SubtleCrypto): SubtleCrypto;
export declare function installEd25519Fallback(): Promise<SubtleCrypto>;
export declare function verifySignatureOverDigest(key: CryptoKey, digest: Uint8Array, sig: Uint8Array): Promise<boolean>;
