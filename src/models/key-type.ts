import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of key pair. Note that ED25519 keys are not supported for Windows instances. Default:
 * rsa
 */
export const KeyType = {
  Rsa: "rsa",
  Ed25519: "ed25519",
} as const;
export type KeyType = (typeof KeyType)[keyof typeof KeyType] | (string & {});

export const keyTypeSchema: EnumSchema<KeyType> = s.enumOf<KeyType>(KeyType);
