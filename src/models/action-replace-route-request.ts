import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionReplaceRouteRequest = {
  /** @default "ReplaceRoute" */
  action?: "ReplaceRoute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the prefix list for the route. */
  destinationPrefixListId?: string;
  /** The ID of a VPC endpoint. Supported for Gateway Load Balancer endpoints only. */
  vpcEndpointId?: string;
  /** Specifies whether to reset the local route to its default target (local). */
  localTarget?: boolean;
  /** The ID of a transit gateway. */
  transitGatewayId?: string;
  /** The ID of the local gateway. */
  localGatewayId?: string;
  /** [IPv4 traffic only] The ID of a carrier gateway. */
  carrierGatewayId?: string;
  /** The Amazon Resource Name (ARN) of the core network. */
  coreNetworkArn?: string;
  /** The Amazon Resource Name (ARN) of the ODB network. */
  odbNetworkArn?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the route table. */
  routeTableId: string;
  /**
   * The IPv4 CIDR address block used for the destination match. The value that you provide must
   * match the CIDR of an existing route in the table.
   */
  destinationCidrBlock?: string;
  /** The ID of an internet gateway or virtual private gateway. */
  gatewayId?: string;
  /**
   * The IPv6 CIDR address block used for the destination match. The value that you provide must
   * match the CIDR of an existing route in the table.
   */
  destinationIpv6CidrBlock?: string;
  /** [IPv6 traffic only] The ID of an egress-only internet gateway. */
  egressOnlyInternetGatewayId?: string;
  /** The ID of a NAT instance in your VPC. */
  instanceId?: string;
  /** The ID of a network interface. */
  networkInterfaceId?: string;
  /** The ID of a VPC peering connection. */
  vpcPeeringConnectionId?: string;
  /** [IPv4 traffic only] The ID of a NAT gateway. */
  natGatewayId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionReplaceRouteRequestSchema: Schema<ActionReplaceRouteRequest> =
  s.object<ActionReplaceRouteRequest>(
    {
      action: s.defaulted(s.literal("ReplaceRoute"), "ReplaceRoute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      destinationPrefixListId: s.optional(s.string()),
      vpcEndpointId: s.optional(s.string()),
      localTarget: s.optional(s.boolean()),
      transitGatewayId: s.optional(s.string()),
      localGatewayId: s.optional(s.string()),
      carrierGatewayId: s.optional(s.string()),
      coreNetworkArn: s.optional(s.string()),
      odbNetworkArn: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      routeTableId: s.string(),
      destinationCidrBlock: s.optional(s.string()),
      gatewayId: s.optional(s.string()),
      destinationIpv6CidrBlock: s.optional(s.string()),
      egressOnlyInternetGatewayId: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      networkInterfaceId: s.optional(s.string()),
      vpcPeeringConnectionId: s.optional(s.string()),
      natGatewayId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        destinationPrefixListId: "DestinationPrefixListId",
        vpcEndpointId: "VpcEndpointId",
        localTarget: "LocalTarget",
        transitGatewayId: "TransitGatewayId",
        localGatewayId: "LocalGatewayId",
        carrierGatewayId: "CarrierGatewayId",
        coreNetworkArn: "CoreNetworkArn",
        odbNetworkArn: "OdbNetworkArn",
        dryRun: "DryRun",
        routeTableId: "RouteTableId",
        destinationCidrBlock: "DestinationCidrBlock",
        gatewayId: "GatewayId",
        destinationIpv6CidrBlock: "DestinationIpv6CidrBlock",
        egressOnlyInternetGatewayId: "EgressOnlyInternetGatewayId",
        instanceId: "InstanceId",
        networkInterfaceId: "NetworkInterfaceId",
        vpcPeeringConnectionId: "VpcPeeringConnectionId",
        natGatewayId: "NatGatewayId",
      },
    },
    { additionalProperties: s.json() },
  );
