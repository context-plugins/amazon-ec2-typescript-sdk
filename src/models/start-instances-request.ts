import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartInstancesRequest = {
  /** The IDs of the instances. */
  instanceIds: string[];
  /** Reserved. */
  additionalInfo?: string;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startInstancesRequestSchema: Schema<StartInstancesRequest> = s.object<StartInstancesRequest>(
  {
    instanceIds: s.array(s.string()),
    additionalInfo: s.optional(s.string()),
    dryRun: s.optional(s.boolean()),
    _keysMap: {
      instanceIds: "InstanceIds",
      additionalInfo: "AdditionalInfo",
      dryRun: "DryRun",
    },
  },
  { additionalProperties: s.json() },
);
