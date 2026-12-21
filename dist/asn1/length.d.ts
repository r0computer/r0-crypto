// Modified by r0, 2026
import { ByteStream } from "../stream.js";
export declare function decodeLength(stream: ByteStream): number;
export declare function encodeLength(len: number): Uint8Array;
