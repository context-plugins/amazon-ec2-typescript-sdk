import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateRouteRequest = {
  /** @default "CreateRoute" */
  action?: "CreateRoute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of a prefix list used for the destination match. */
  destinationPrefixListId?: string;
  /** The ID of a VPC endpoint. Supported for Gateway Load Balancer endpoints only. */
  vpcEndpointId?: string;
  /** The ID of a transit gateway. */
  transitGatewayId?: string;
  /** The ID of the local gateway. */
  localGatewayId?: string;
  /**
   * The ID of the carrier gateway. You can only use this option when the VPC contains a subnet
   * which is associated with a Wavelength Zone.
   */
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
  /** The ID of the route table for the route. */
  routeTableId: string;
  /**
   * The IPv4 CIDR address block used for the destination match. Routing decisions are based on the
   * most specific match. We modify the specified CIDR block to its canonical form; for example, if
   * you specify 100.68.0.18/18, we modify it to 100.68.0.0/18.
   */
  destinationCidrBlock?: string;
  /** The ID of an internet gateway or virtual private gateway attached to your VPC. */
  gatewayId?: string;
  /**
   * The IPv6 CIDR block used for the destination match. Routing decisions are based on the most
   * specific match.
   */
  destinationIpv6CidrBlock?: string;
  /** [IPv6 traffic only] The ID of an egress-only internet gateway. */
  egressOnlyInternetGatewayId?: string;
  /**
   * The ID of a NAT instance in your VPC. The operation fails if you specify an instance ID unless
   * exactly one network interface is attached.
   */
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

export const actionCreateRouteRequestSchema: Schema<ActionCreateRouteRequest> =
  s.object<ActionCreateRouteRequest>(
    {
      action: s.defaulted(s.literal("CreateRoute"), "CreateRoute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      destinationPrefixListId: s.optional(s.string()),
      vpcEndpointId: s.optional(s.string()),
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
