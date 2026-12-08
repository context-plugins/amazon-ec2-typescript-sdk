import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  peeringConnectionOptionsRequestSchema,
  type PeeringConnectionOptionsRequest,
} from "./peering-connection-options-request.js";

export type ActionModifyVpcPeeringConnectionOptionsRequest = {
  /** @default "ModifyVpcPeeringConnectionOptions" */
  action?: "ModifyVpcPeeringConnectionOptions";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  accepterPeeringConnectionOptions?: PeeringConnectionOptionsRequest;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  requesterPeeringConnectionOptions?: PeeringConnectionOptionsRequest;
  /** The ID of the VPC peering connection. */
  vpcPeeringConnectionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVpcPeeringConnectionOptionsRequestSchema: Schema<ActionModifyVpcPeeringConnectionOptionsRequest> =
  s.object<ActionModifyVpcPeeringConnectionOptionsRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyVpcPeeringConnectionOptions"),
        "ModifyVpcPeeringConnectionOptions",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      accepterPeeringConnectionOptions: s.optional(s.lazy(() => peeringConnectionOptionsRequestSchema)),
      dryRun: s.optional(s.boolean()),
      requesterPeeringConnectionOptions: s.optional(s.lazy(() => peeringConnectionOptionsRequestSchema)),
      vpcPeeringConnectionId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        accepterPeeringConnectionOptions: "AccepterPeeringConnectionOptions",
        dryRun: "DryRun",
        requesterPeeringConnectionOptions: "RequesterPeeringConnectionOptions",
        vpcPeeringConnectionId: "VpcPeeringConnectionId",
      },
    },
    { additionalProperties: s.json() },
  );
