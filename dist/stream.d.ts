// Modified by r0, 2026
export declare class ByteStream {
    private static BLOCK_SIZE;
    private view;
    private start;
    constructor(buffer?: Uint8Array);
    get buffer(): Uint8Array;
    get length(): number;
    get position(): number;
    seek(position: number): void;
    slice(start: number, len: number): Uint8Array;
    appendChar(char: number): void;
    appendUint16(num: number): void;
    appendUint24(num: number): void;
    appendView(view: Uint8Array): void;
    getBlock(size: number): Uint8Array;
    getUint8(): number;
    getUint16(): number;
    private ensureCapacity;
    private realloc;
}
