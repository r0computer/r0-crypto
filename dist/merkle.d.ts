// Modified by r0, 2026
export declare const hashLeaf: (data: Uint8Array) => Promise<Uint8Array>;
export declare const hashChildren: (left: Uint8Array, right: Uint8Array) => Promise<Uint8Array>;
export declare function rootHash(leafHashes: Uint8Array[]): Promise<Uint8Array>;
export declare function verifyInclusionProof(leafHash: Uint8Array, index: number, size: number, root: Uint8Array, proof: Uint8Array[]): Promise<boolean>;
export declare function verifyConsistencyProof(size1: number, size2: number, root1: Uint8Array, root2: Uint8Array, proof: Uint8Array[]): Promise<boolean>;
