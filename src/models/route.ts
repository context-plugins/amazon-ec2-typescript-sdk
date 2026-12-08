import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { originSchema, type Origin } from "./origin.js";
import { stateRouteSchema, type StateRoute } from "./state-route.js";

export type Route = {
  /** The IPv4 CIDR block used for the destination match. */
  destinationCidrBlock?: string;
  /** The IPv6 CIDR block used for the destination match. */
  destinationIpv6CidrBlock?: string;
  /** The prefix of the Amazon Web Services service. */
  destinationPrefixListId?: string;
  /** The ID of the egress-only internet gateway. */
  egressOnlyInternetGatewayId?: string;
  /** The ID of a gateway attached to your VPC. */
  gatewayId?: string;
  /** The ID of a NAT instance in your VPC. */
  instanceId?: string;
  /** The ID of Amazon Web Services account that owns the instance. */
  instanceOwnerId?: string;
  /** The ID of a NAT gateway. */
  natGatewayId?: string;
  /** The ID of a transit gateway. */
  transitGatewayId?: string;
  /** The ID of the local gateway. */
  localGatewayId?: string;
  /** The ID of the carrier gateway. */
  carrierGatewayId?: string;
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /**
   * Describes how the route was created. CreateRouteTable - The route was automatically created
   * when the route table was created. CreateRoute - The route was manually added to the route
   * table. EnableVgwRoutePropagation - The route was propagated by route propagation. Advertisement
   * - The route was created dynamically by Amazon VPC Route Server.
   */
  origin?: Origin;
  /**
   * The state of the route. The blackhole state indicates that the route's target isn't available
   * (for example, the specified gateway isn't attached to the VPC, or the specified NAT instance
   * has been terminated).
   */
  state?: StateRoute;
  /** The ID of a VPC peering connection. */
  vpcPeeringConnectionId?: string;
  /** The Amazon Resource Name (ARN) of the core network. */
  coreNetworkArn?: string;
  /** The Amazon Resource Name (ARN) of the ODB network. */
  odbNetworkArn?: string;
  /** The next hop IP address for routes propagated by VPC Route Server into VPC route tables. */
  ipAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeSchema: Schema<Route> = s.object<Route>(
  {
    destinationCidrBlock: s.optional(s.string()),
    destinationIpv6CidrBlock: s.optional(s.string()),
    destinationPrefixListId: s.optional(s.string()),
    egressOnlyInternetGatewayId: s.optional(s.string()),
    gatewayId: s.optional(s.string()),
    instanceId: s.optional(s.string()),
    instanceOwnerId: s.optional(s.string()),
    natGatewayId: s.optional(s.string()),
    transitGatewayId: s.optional(s.string()),
    localGatewayId: s.optional(s.string()),
    carrierGatewayId: s.optional(s.string()),
    networkInterfaceId: s.optional(s.string()),
    origin: s.optional(s.lazy(() => originSchema)),
    state: s.optional(s.lazy(() => stateRouteSchema)),
    vpcPeeringConnectionId: s.optional(s.string()),
    coreNetworkArn: s.optional(s.string()),
    odbNetworkArn: s.optional(s.string()),
    ipAddress: s.optional(s.string()),
    _keysMap: {
      destinationCidrBlock: "DestinationCidrBlock",
      destinationIpv6CidrBlock: "DestinationIpv6CidrBlock",
      destinationPrefixListId: "DestinationPrefixListId",
      egressOnlyInternetGatewayId: "EgressOnlyInternetGatewayId",
      gatewayId: "GatewayId",
      instanceId: "InstanceId",
      instanceOwnerId: "InstanceOwnerId",
      natGatewayId: "NatGatewayId",
      transitGatewayId: "TransitGatewayId",
      localGatewayId: "LocalGatewayId",
      carrierGatewayId: "CarrierGatewayId",
      networkInterfaceId: "NetworkInterfaceId",
      origin: "Origin",
      state: "State",
      vpcPeeringConnectionId: "VpcPeeringConnectionId",
      coreNetworkArn: "CoreNetworkArn",
      odbNetworkArn: "OdbNetworkArn",
      ipAddress: "IpAddress",
    },
  },
  { additionalProperties: s.json() },
);
