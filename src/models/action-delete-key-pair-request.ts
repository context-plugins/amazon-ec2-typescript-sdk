import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteKeyPairRequest = {
  /** @default "DeleteKeyPair" */
  action?: "DeleteKeyPair";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The name of the key pair. */
  keyName?: string;
  /** The ID of the key pair. */
  keyPairId?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteKeyPairRequestSchema: Schema<ActionDeleteKeyPairRequest> =
  s.object<ActionDeleteKeyPairRequest>(
    {
      action: s.defaulted(s.literal("DeleteKeyPair"), "DeleteKeyPair"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      keyName: s.optional(s.string()),
      keyPairId: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        keyName: "KeyName",
        keyPairId: "KeyPairId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
