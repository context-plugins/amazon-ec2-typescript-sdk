import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteVpcPeeringConnectionRequest = {
  /** @default "DeleteVpcPeeringConnection" */
  action?: "DeleteVpcPeeringConnection";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the VPC peering connection. */
  vpcPeeringConnectionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteVpcPeeringConnectionRequestSchema: Schema<ActionDeleteVpcPeeringConnectionRequest> =
  s.object<ActionDeleteVpcPeeringConnectionRequest>(
    {
      action: s.defaulted(s.literal("DeleteVpcPeeringConnection"), "DeleteVpcPeeringConnection"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      vpcPeeringConnectionId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        vpcPeeringConnectionId: "VpcPeeringConnectionId",
      },
    },
    { additionalProperties: s.json() },
  );
