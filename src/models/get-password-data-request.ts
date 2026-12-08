import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPasswordDataRequest = {
  /** The ID of the Windows instance. */
  instanceId: string;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPasswordDataRequestSchema: Schema<GetPasswordDataRequest> = s.object<GetPasswordDataRequest>(
  {
    instanceId: s.string(),
    dryRun: s.optional(s.boolean()),
    _keysMap: {
      instanceId: "InstanceId",
      dryRun: "DryRun",
    },
  },
  { additionalProperties: s.json() },
);
