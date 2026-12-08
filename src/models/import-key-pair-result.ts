import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ImportKeyPairResult = {
  /**
   * For RSA key pairs, the key fingerprint is the MD5 public key fingerprint as specified in
   * section 4 of RFC 4716. For ED25519 key pairs, the key fingerprint is the base64-encoded SHA-256
   * digest, which is the default for OpenSSH, starting with OpenSSH 6.8.
   */
  keyFingerprint?: string;
  /** The key pair name that you provided. */
  keyName?: string;
  /** The ID of the resulting key pair. */
  keyPairId?: string;
  /** The tags applied to the imported key pair. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importKeyPairResultSchema: Schema<ImportKeyPairResult> = s.object<ImportKeyPairResult>(
  {
    keyFingerprint: s.optional(s.string()),
    keyName: s.optional(s.string()),
    keyPairId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      keyFingerprint: "KeyFingerprint",
      keyName: "KeyName",
      keyPairId: "KeyPairId",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
