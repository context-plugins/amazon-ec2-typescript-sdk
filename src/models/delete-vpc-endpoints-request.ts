import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteVpcEndpointsRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IDs of the VPC endpoints. */
  vpcEndpointIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVpcEndpointsRequestSchema: Schema<DeleteVpcEndpointsRequest> =
  s.object<DeleteVpcEndpointsRequest>(
    {
      dryRun: s.optional(s.boolean()),
      vpcEndpointIds: s.array(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        vpcEndpointIds: "VpcEndpointIds",
      },
    },
    { additionalProperties: s.json() },
  );
