// Modified by r0, 2026
export declare function parseInteger(buf: Uint8Array): bigint;
export declare function parseStringASCII(buf: Uint8Array): string;
export declare function parseTime(buf: Uint8Array, shortYear: boolean): Date;
export declare function parseOID(buf: Uint8Array): string;
export declare function parseBoolean(buf: Uint8Array): boolean;
export declare function parseBitString(buf: Uint8Array): number[];
