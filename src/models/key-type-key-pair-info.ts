import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of key pair. */
export const KeyTypeKeyPairInfo = {
  Rsa: "rsa",
  Ed25519: "ed25519",
} as const;
export type KeyTypeKeyPairInfo = (typeof KeyTypeKeyPairInfo)[keyof typeof KeyTypeKeyPairInfo] | (string & {});

export const keyTypeKeyPairInfoSchema: EnumSchema<KeyTypeKeyPairInfo> =
  s.enumOf<KeyTypeKeyPairInfo>(KeyTypeKeyPairInfo);
