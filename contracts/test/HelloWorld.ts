import {
  Storage,
  generateEvent,
  callerHasWriteAccess,
} from "@massalabs/massa-as-sdk";
import { Args } from "@massalabs/as-types";
import { stringToBytes } from "@massalabs/as-types/assembly/serialization/strings";

export function constructor(binaryArgs: StaticArray<u8>): StaticArray<u8> {
  const args = new Args(binaryArgs);
  const message = args.nextString().unwrap();
  Storage.set<string>("message", message);
  generateEvent(`HelloWorld contract initialized with message: ${message}`);
  return [];
}

export function setMessage(binaryArgs: StaticArray<u8>): StaticArray<u8> {
  if (!callerHasWriteAccess()) {
    generateEvent("Callable only by the contract owner.");
    return [];
  }
  
  const args = new Args(binaryArgs);
  const message = args.nextString().unwrap();
  Storage.set<string>("message", message);
  generateEvent(`Message updated to: ${message}`);
  return [];
}

export function getMessage(_args: StaticArray<u8>): StaticArray<u8> {
  const message = Storage.get<string>("message");
  return stringToBytes(message);
}