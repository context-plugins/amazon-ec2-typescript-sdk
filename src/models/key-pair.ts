import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type KeyPair = {
  /** The ID of the key pair. */
  keyPairId?: string;
  /** Any tags applied to the key pair. */
  tags?: Tag[];
  /** The name of the key pair. */
  keyName?: string;
  /**
   * For RSA key pairs, the key fingerprint is the SHA-1 digest of the DER encoded private key. For
   * ED25519 key pairs, the key fingerprint is the base64-encoded SHA-256 digest, which is the
   * default for OpenSSH, starting with OpenSSH 6.8.
   */
  keyFingerprint?: string;
  /** An unencrypted PEM encoded RSA or ED25519 private key. */
  keyMaterial?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyPairSchema: Schema<KeyPair> = s.object<KeyPair>(
  {
    keyPairId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    keyName: s.optional(s.string()),
    keyFingerprint: s.optional(s.string()),
    keyMaterial: s.optional(s.string()),
    _keysMap: {
      keyPairId: "KeyPairId",
      tags: "Tags",
      keyName: "KeyName",
      keyFingerprint: "KeyFingerprint",
      keyMaterial: "KeyMaterial",
    },
  },
  { additionalProperties: s.json() },
);
