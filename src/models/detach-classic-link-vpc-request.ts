import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetachClassicLinkVpcRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the instance to unlink from the VPC. */
  instanceId: string;
  /** The ID of the VPC to which the instance is linked. */
  vpcId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detachClassicLinkVpcRequestSchema: Schema<DetachClassicLinkVpcRequest> =
  s.object<DetachClassicLinkVpcRequest>(
    {
      dryRun: s.optional(s.boolean()),
      instanceId: s.string(),
      vpcId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        instanceId: "InstanceId",
        vpcId: "VpcId",
      },
    },
    { additionalProperties: s.json() },
  );
