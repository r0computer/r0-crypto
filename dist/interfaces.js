// Modified by r0, 2026
export var KeyTypes;
(function (KeyTypes) {
    KeyTypes["Ecdsa"] = "ECDSA";
    KeyTypes["Ed25519"] = "Ed25519";
    KeyTypes["RSA"] = "RSA";
})(KeyTypes || (KeyTypes = {}));
export var EcdsaTypes;
(function (EcdsaTypes) {
    EcdsaTypes["P256"] = "P-256";
    EcdsaTypes["P384"] = "P-384";
    EcdsaTypes["P521"] = "P-521";
})(EcdsaTypes || (EcdsaTypes = {}));
export var HashAlgorithms;
(function (HashAlgorithms) {
    HashAlgorithms["SHA256"] = "SHA-256";
    HashAlgorithms["SHA384"] = "SHA-384";
    HashAlgorithms["SHA512"] = "SHA-512";
})(HashAlgorithms || (HashAlgorithms = {}));
export var RsaAlgorithms;
(function (RsaAlgorithms) {
    RsaAlgorithms["PKCS1v15"] = "RSASSA-PKCS1-v1_5";
    RsaAlgorithms["PSS"] = "RSA-PSS";
})(RsaAlgorithms || (RsaAlgorithms = {}));
export var RsaSchemes;
(function (RsaSchemes) {
    RsaSchemes["PKCS1"] = "PKCS1";
    RsaSchemes["RSAPKCS1"] = "RSAPKCS1";
})(RsaSchemes || (RsaSchemes = {}));
