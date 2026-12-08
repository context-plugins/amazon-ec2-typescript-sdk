import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionImportKeyPairRequest = {
  /** @default "ImportKeyPair" */
  action?: "ImportKeyPair";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The tags to apply to the imported key pair. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** A unique name for the key pair. */
  keyName: string;
  /** The public key. */
  publicKeyMaterial: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionImportKeyPairRequestSchema: Schema<ActionImportKeyPairRequest> =
  s.object<ActionImportKeyPairRequest>(
    {
      action: s.defaulted(s.literal("ImportKeyPair"), "ImportKeyPair"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      keyName: s.string(),
      publicKeyMaterial: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
        keyName: "KeyName",
        publicKeyMaterial: "PublicKeyMaterial",
      },
    },
    { additionalProperties: s.json() },
  );
