"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.constructor = constructor;
exports.setMessage = setMessage;
exports.getMessage = getMessage;
const massa_as_sdk_1 = require("@massalabs/massa-as-sdk");
const as_types_1 = require("@massalabs/as-types");
const strings_1 = require("@massalabs/as-types/assembly/serialization/strings");
function constructor(binaryArgs) {
    const args = new as_types_1.Args(binaryArgs);
    const message = args.nextString().unwrap();
    massa_as_sdk_1.Storage.set("message", message);
    (0, massa_as_sdk_1.generateEvent)(`HelloWorld contract initialized with message: ${message}`);
    return [];
}
function setMessage(binaryArgs) {
    if (!(0, massa_as_sdk_1.callerHasWriteAccess)()) {
        (0, massa_as_sdk_1.generateEvent)("Callable only by the contract owner.");
        return [];
    }
    const args = new as_types_1.Args(binaryArgs);
    const message = args.nextString().unwrap();
    massa_as_sdk_1.Storage.set("message", message);
    (0, massa_as_sdk_1.generateEvent)(`Message updated to: ${message}`);
    return [];
}
function getMessage(_args) {
    const message = massa_as_sdk_1.Storage.get("message");
    return (0, strings_1.stringToBytes)(message);
}
//# sourceMappingURL=HelloWorld.js.map