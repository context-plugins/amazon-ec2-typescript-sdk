import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateClientVpnRouteRequest = {
  /** @default "CreateClientVpnRoute" */
  action?: "CreateClientVpnRoute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Client VPN endpoint to which to add the route. */
  clientVpnEndpointId: string;
  /**
   * The IPv4 address range, in CIDR notation, of the route destination. For example: To add a route
   * for Internet access, enter 0.0.0.0/0 To add a route for a peered VPC, enter the peered VPC's
   * IPv4 CIDR range To add a route for an on-premises network, enter the Amazon Web Services
   * Site-to-Site VPN connection's IPv4 CIDR range To add a route for the local network, enter the
   * client CIDR range
   */
  destinationCidrBlock: string;
  /**
   * The ID of the subnet through which you want to route traffic. The specified subnet must be an
   * existing target network of the Client VPN endpoint. Alternatively, if you're adding a route for
   * the local network, specify local. This parameter is required for VPC-based Client VPN
   * endpoints. For Transit Gateway-based endpoints, this parameter is not required.
   */
  targetVpcSubnetId?: string;
  /** A brief description of the route. */
  description?: string;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateClientVpnRouteRequestSchema: Schema<ActionCreateClientVpnRouteRequest> =
  s.object<ActionCreateClientVpnRouteRequest>(
    {
      action: s.defaulted(s.literal("CreateClientVpnRoute"), "CreateClientVpnRoute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientVpnEndpointId: s.string(),
      destinationCidrBlock: s.string(),
      targetVpcSubnetId: s.optional(s.string()),
      description: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientVpnEndpointId: "ClientVpnEndpointId",
        destinationCidrBlock: "DestinationCidrBlock",
        targetVpcSubnetId: "TargetVpcSubnetId",
        description: "Description",
        clientToken: "ClientToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
