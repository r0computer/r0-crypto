// Modified by r0, 2026
export declare function base64ToUint8Array(base64: string): Uint8Array;
export declare function base64UrlToUint8Array(base64url: string): Uint8Array;
export declare function Uint8ArrayToBase64Url(uint8Array: Uint8Array): string;
export declare function Uint8ArrayToBase64(uint8Array: Uint8Array): string;
export declare function hexToUint8Array(hex: string): Uint8Array;
export declare function Uint8ArrayToHex(data: Uint8Array): string;
export declare function stringToUint8Array(str: string): Uint8Array;
export declare function Uint8ArrayToString(uint8Array: Uint8Array): string;
export declare function readBigInt64BE(uint8Array: Uint8Array, offset?: number): bigint;
export declare function base64Encode(str: string): string;
export declare function base64Decode(str: string): string;
export declare function concatBytes(...parts: Uint8Array[]): Uint8Array;
export declare function uint8ArrayEqual(a: Uint8Array, b: Uint8Array): boolean;
