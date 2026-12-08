import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLaunchTemplateDataRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the instance. */
  instanceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLaunchTemplateDataRequestSchema: Schema<GetLaunchTemplateDataRequest> =
  s.object<GetLaunchTemplateDataRequest>(
    {
      dryRun: s.optional(s.boolean()),
      instanceId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        instanceId: "InstanceId",
      },
    },
    { additionalProperties: s.json() },
  );
