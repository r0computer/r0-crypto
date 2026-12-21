// Modified by r0, 2026
/*
Copyright 2023 The Sigstore Authors.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

Adapted from: https://github.com/sigstore/sigstore-js/blob/main/packages/core/src/asn1/obj.ts
Changes: Buffer → Uint8Array for browser compatibility
*/
import { ByteStream } from "../stream.js";
import { ASN1ParseError, ASN1TypeError } from "./error.js";
import { decodeLength, encodeLength } from "./length.js";
import { parseBitString, parseBoolean, parseInteger, parseOID, parseTime } from "./parse.js";
import { ASN1Tag } from "./tag.js";
export class ASN1Obj {
    constructor(tag, value, subs) {
        this.tag = tag;
        this.value = value;
        this.subs = subs;
    }
    // Constructs an ASN.1 object from DER-encoded bytes. The whole buffer must be one object.
    static parseBuffer(buf) {
        const stream = new ByteStream(buf);
        const obj = parseStream(stream, 0);
        if (stream.position !== buf.length) {
            throw new ASN1ParseError("trailing bytes after ASN.1 object");
        }
        return obj;
    }
    toDER() {
        const valueStream = new ByteStream();
        if (this.subs.length > 0) {
            for (const sub of this.subs) {
                valueStream.appendView(sub.toDER());
            }
        }
        else {
            valueStream.appendView(this.value);
        }
        const value = valueStream.buffer;
        // Concat tag/length/value
        const obj = new ByteStream();
        obj.appendChar(this.tag.toDER());
        obj.appendView(encodeLength(value.length));
        obj.appendView(value);
        return obj.buffer;
    }
    /////////////////////////////////////////////////////////////////////////////
    // Convenience methods for parsing ASN.1 primitives into JS types
    // Returns the ASN.1 object's value as a boolean. Throws an error if the
    // object is not a boolean.
    toBoolean() {
        if (!this.tag.isBoolean()) {
            throw new ASN1TypeError("not a boolean");
        }
        return parseBoolean(this.value);
    }
    // Returns the ASN.1 object's value as a BigInt. Throws an error if the
    // object is not an integer.
    toInteger() {
        if (!this.tag.isInteger()) {
            throw new ASN1TypeError("not an integer");
        }
        return parseInteger(this.value);
    }
    // Returns the ASN.1 object's value as an OID string. Throws an error if the
    // object is not an OID.
    toOID() {
        if (!this.tag.isOID()) {
            throw new ASN1TypeError("not an OID");
        }
        return parseOID(this.value);
    }
    // Returns the ASN.1 object's value as a Date. Throws an error if the object
    // is not either a UTCTime or a GeneralizedTime.
    toDate() {
        switch (true) {
            case this.tag.isUTCTime():
                return parseTime(this.value, true);
            case this.tag.isGeneralizedTime():
                return parseTime(this.value, false);
            default:
                throw new ASN1TypeError("not a date");
        }
    }
    // Returns the ASN.1 object's value as a number[] where each number is the
    // value of a bit in the bit string. Throws an error if the object is not a
    // bit string.
    toBitString() {
        if (!this.tag.isBitString()) {
            throw new ASN1TypeError("not a bit string");
        }
        return parseBitString(this.value);
    }
}
/////////////////////////////////////////////////////////////////////////////
// Internal stream parsing functions
// Deeper than any X.509 or CMS structure needs; bounds recursion so crafted input cannot exhaust the stack.
const MAX_DEPTH = 32;
function parseStream(stream, depth) {
    if (depth > MAX_DEPTH) {
        throw new ASN1ParseError("nesting too deep");
    }
    // Parse tag, length, and value from stream
    const tag = new ASN1Tag(stream.getUint8());
    const len = decodeLength(stream);
    const value = stream.slice(stream.position, len);
    const start = stream.position;
    let subs = [];
    // If the object is constructed, parse its children. Sometimes, children
    // are embedded in OCTESTRING objects, so we need to check those
    // for children as well.
    if (tag.constructed) {
        subs = collectSubs(stream, len, depth + 1);
    }
    else if (tag.isOctetString()) {
        // Attempt to parse children of OCTETSTRING objects. If anything fails,
        // assume the object is not constructed and treat as primitive.
        try {
            subs = collectSubs(stream, len, depth + 1);
        }
        catch {
            // Fail silently and treat as primitive
        }
    }
    // If there are no children, move stream cursor to the end of the object
    if (subs.length === 0) {
        stream.seek(start + len);
    }
    return new ASN1Obj(tag, value, subs);
}
function collectSubs(stream, len, depth) {
    // Calculate end of object content
    const end = stream.position + len;
    // Make sure there are enough bytes left in the stream. This should never
    // happen, cause it'll get caught when the stream is sliced in parseStream.
    // Leaving as an extra check just in case.
    /* istanbul ignore if */
    if (end > stream.length) {
        throw new ASN1ParseError("invalid length");
    }
    // Parse all children
    const subs = [];
    while (stream.position < end) {
        subs.push(parseStream(stream, depth));
    }
    // When we're done parsing children, we should be at the end of the object
    if (stream.position !== end) {
        throw new ASN1ParseError("invalid length");
    }
    return subs;
}
