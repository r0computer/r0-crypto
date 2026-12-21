// Modified by r0, 2026
export function base64ToUint8Array(base64) {
    const binaryString = atob(base64);
    const length = binaryString.length;
    const bytes = new Uint8Array(length);
    for (let i = 0; i < length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
}
export function base64UrlToUint8Array(base64url) {
    let base64 = base64url.replace(/-/g, "+").replace(/_/g, "/");
    while (base64.length % 4 !== 0) {
        base64 += "=";
    }
    return base64ToUint8Array(base64);
}
// Unpadded base64url.
export function Uint8ArrayToBase64Url(uint8Array) {
    return Uint8ArrayToBase64(uint8Array).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export function Uint8ArrayToBase64(uint8Array) {
    let binaryString = "";
    for (let i = 0; i < uint8Array.length; i++) {
        binaryString += String.fromCharCode(uint8Array[i]);
    }
    return btoa(binaryString);
}
export function hexToUint8Array(hex) {
    // parseInt would accept "1z".
    if (!/^[0-9a-fA-F]*$/.test(hex)) {
        throw new Error("Hex string contains invalid characters");
    }
    if (hex.length % 2 !== 0) {
        throw new Error("Hex string must have an even length");
    }
    const length = hex.length / 2;
    const uint8Array = new Uint8Array(length);
    for (let i = 0; i < length; i++) {
        uint8Array[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    }
    return uint8Array;
}
export function Uint8ArrayToHex(data) {
    let hexString = "";
    for (let i = 0; i < data.length; i++) {
        let hex = data[i].toString(16);
        if (hex.length === 1) {
            hex = "0" + hex;
        }
        hexString += hex;
    }
    return hexString;
}
export function stringToUint8Array(str) {
    const encoder = new TextEncoder();
    return encoder.encode(str);
}
export function Uint8ArrayToString(uint8Array) {
    const decoder = new TextDecoder("utf-8");
    return decoder.decode(uint8Array);
}
export function readBigInt64BE(uint8Array, offset) {
    if (offset === undefined) {
        offset = 0;
    }
    const hex = Uint8ArrayToHex(uint8Array.slice(offset, offset + 8));
    return BigInt(`0x${hex}`);
}
export function base64Encode(str) {
    return Uint8ArrayToBase64(stringToUint8Array(str));
}
export function base64Decode(str) {
    return Uint8ArrayToString(base64ToUint8Array(str));
}
export function concatBytes(...parts) {
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let offset = 0;
    for (const part of parts) {
        out.set(part, offset);
        offset += part.length;
    }
    return out;
}
export function uint8ArrayEqual(a, b) {
    if (a.byteLength !== b.byteLength) {
        return false;
    }
    let result = 0;
    for (let i = 0; i < a.byteLength; i++) {
        result |= a[i] ^ b[i];
    }
    return result === 0;
}
