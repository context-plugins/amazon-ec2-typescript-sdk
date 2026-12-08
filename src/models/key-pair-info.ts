import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyTypeKeyPairInfoSchema, type KeyTypeKeyPairInfo } from "./key-type-key-pair-info.js";
import { tagSchema, type Tag } from "./tag.js";

export type KeyPairInfo = {
  /** The ID of the key pair. */
  keyPairId?: string;
  /** The type of key pair. */
  keyType?: KeyTypeKeyPairInfo;
  /** Any tags applied to the key pair. */
  tags?: Tag[];
  /** The public key material. */
  publicKey?: string;
  /**
   * If you used Amazon EC2 to create the key pair, this is the date and time when the key was
   * created, in ISO 8601 date-time format, in the UTC time zone. If you imported an existing key
   * pair to Amazon EC2, this is the date and time the key was imported, in ISO 8601 date-time
   * format, in the UTC time zone.
   */
  createTime?: Date;
  /** The name of the key pair. */
  keyName?: string;
  /**
   * If you used CreateKeyPair to create the key pair: For RSA key pairs, the key fingerprint is the
   * SHA-1 digest of the DER encoded private key. For ED25519 key pairs, the key fingerprint is the
   * base64-encoded SHA-256 digest, which is the default for OpenSSH, starting with OpenSSH 6.8. If
   * you used ImportKeyPair to provide Amazon Web Services the public key: For RSA key pairs, the
   * key fingerprint is the MD5 public key fingerprint as specified in section 4 of RFC4716. For
   * ED25519 key pairs, the key fingerprint is the base64-encoded SHA-256 digest, which is the
   * default for OpenSSH, starting with Open
   */
  keyFingerprint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyPairInfoSchema: Schema<KeyPairInfo> = s.object<KeyPairInfo>(
  {
    keyPairId: s.optional(s.string()),
    keyType: s.optional(s.lazy(() => keyTypeKeyPairInfoSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    publicKey: s.optional(s.string()),
    createTime: s.optional(s.dateTime()),
    keyName: s.optional(s.string()),
    keyFingerprint: s.optional(s.string()),
    _keysMap: {
      keyPairId: "KeyPairId",
      keyType: "KeyType",
      tags: "Tags",
      publicKey: "PublicKey",
      createTime: "CreateTime",
      keyName: "KeyName",
      keyFingerprint: "KeyFingerprint",
    },
  },
  { additionalProperties: s.json() },
);
