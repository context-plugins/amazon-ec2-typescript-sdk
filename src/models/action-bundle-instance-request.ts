import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storageSchema, type Storage } from "./storage.js";

export type ActionBundleInstanceRequest = {
  /** @default "BundleInstance" */
  action?: "BundleInstance";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the instance to bundle. Default: None */
  instanceId: string;
  storage: Storage;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionBundleInstanceRequestSchema: Schema<ActionBundleInstanceRequest> =
  s.object<ActionBundleInstanceRequest>(
    {
      action: s.defaulted(s.literal("BundleInstance"), "BundleInstance"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceId: s.string(),
      storage: storageSchema,
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceId: "InstanceId",
        storage: "Storage",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
