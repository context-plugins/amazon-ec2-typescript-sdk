import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceptVpcEndpointConnectionsRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the VPC endpoint service. */
  serviceId: string;
  /** The IDs of the interface VPC endpoints. */
  vpcEndpointIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptVpcEndpointConnectionsRequestSchema: Schema<AcceptVpcEndpointConnectionsRequest> =
  s.object<AcceptVpcEndpointConnectionsRequest>(
    {
      dryRun: s.optional(s.boolean()),
      serviceId: s.string(),
      vpcEndpointIds: s.array(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        serviceId: "ServiceId",
        vpcEndpointIds: "VpcEndpointIds",
      },
    },
    { additionalProperties: s.json() },
  );
