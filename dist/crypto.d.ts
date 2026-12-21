// Modified by r0, 2026
export declare function getSubtle(): Promise<SubtleCrypto>;
export declare function setSubtle(subtle: SubtleCrypto | Promise<SubtleCrypto>): void;
export declare function digest(algorithm: string, data: Uint8Array): Promise<Uint8Array>;
export declare const sha256: (data: Uint8Array) => Promise<Uint8Array>;
export declare function importKey(keytype: string, scheme: string, key: string): Promise<CryptoKey>;
export declare function verifySignature(key: CryptoKey, signed: Uint8Array, sig: Uint8Array, hash?: string): Promise<boolean>;
