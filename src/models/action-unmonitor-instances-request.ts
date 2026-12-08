import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUnmonitorInstancesRequest = {
  /** @default "UnmonitorInstances" */
  action?: "UnmonitorInstances";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the instances. */
  instanceIds: string[];
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUnmonitorInstancesRequestSchema: Schema<ActionUnmonitorInstancesRequest> =
  s.object<ActionUnmonitorInstancesRequest>(
    {
      action: s.defaulted(s.literal("UnmonitorInstances"), "UnmonitorInstances"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceIds: s.array(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceIds: "InstanceIds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
