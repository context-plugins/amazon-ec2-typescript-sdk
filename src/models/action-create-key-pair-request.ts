import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyFormatSchema, type KeyFormat } from "./key-format.js";
import { keyTypeSchema, type KeyType } from "./key-type.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateKeyPairRequest = {
  /** @default "CreateKeyPair" */
  action?: "CreateKeyPair";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** A unique name for the key pair. Constraints: Up to 255 ASCII characters */
  keyName: string;
  /**
   * The type of key pair. Note that ED25519 keys are not supported for Windows instances. Default:
   * rsa
   */
  keyType?: KeyType;
  /** The tags to apply to the new key pair. */
  tagSpecifications?: TagSpecification[];
  /** The format of the key pair. Default: pem */
  keyFormat?: KeyFormat;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateKeyPairRequestSchema: Schema<ActionCreateKeyPairRequest> =
  s.object<ActionCreateKeyPairRequest>(
    {
      action: s.defaulted(s.literal("CreateKeyPair"), "CreateKeyPair"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      keyName: s.string(),
      keyType: s.optional(s.lazy(() => keyTypeSchema)),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      keyFormat: s.optional(s.lazy(() => keyFormatSchema)),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        keyName: "KeyName",
        keyType: "KeyType",
        tagSpecifications: "TagSpecifications",
        keyFormat: "KeyFormat",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
