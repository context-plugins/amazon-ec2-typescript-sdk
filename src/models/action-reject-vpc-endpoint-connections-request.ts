import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRejectVpcEndpointConnectionsRequest = {
  /** @default "RejectVpcEndpointConnections" */
  action?: "RejectVpcEndpointConnections";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the service. */
  serviceId: string;
  /** The IDs of the VPC endpoints. */
  vpcEndpointIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRejectVpcEndpointConnectionsRequestSchema: Schema<ActionRejectVpcEndpointConnectionsRequest> =
  s.object<ActionRejectVpcEndpointConnectionsRequest>(
    {
      action: s.defaulted(s.literal("RejectVpcEndpointConnections"), "RejectVpcEndpointConnections"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      serviceId: s.string(),
      vpcEndpointIds: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        serviceId: "ServiceId",
        vpcEndpointIds: "VpcEndpointIds",
      },
    },
    { additionalProperties: s.json() },
  );
