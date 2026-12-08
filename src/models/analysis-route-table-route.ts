import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalysisRouteTableRoute = {
  /** The destination IPv4 address, in CIDR notation. */
  destinationCidr?: string;
  /** The prefix of the Amazon Web Services service. */
  destinationPrefixListId?: string;
  /** The ID of an egress-only internet gateway. */
  egressOnlyInternetGatewayId?: string;
  /** The ID of the gateway, such as an internet gateway or virtual private gateway. */
  gatewayId?: string;
  /** The ID of the instance, such as a NAT instance. */
  instanceId?: string;
  /** The ID of a NAT gateway. */
  natGatewayId?: string;
  /** The ID of a network interface. */
  networkInterfaceId?: string;
  /**
   * Describes how the route was created. The following are the possible values: CreateRouteTable -
   * The route was automatically created when the route table was created. CreateRoute - The route
   * was manually added to the route table. EnableVgwRoutePropagation - The route was propagated by
   * route propagation.
   */
  origin?: string;
  /** The ID of a transit gateway. */
  transitGatewayId?: string;
  /** The ID of a VPC peering connection. */
  vpcPeeringConnectionId?: string;
  /** The state. The following are the possible values: active blackhole */
  state?: string;
  /** The ID of a carrier gateway. */
  carrierGatewayId?: string;
  /** The Amazon Resource Name (ARN) of a core network. */
  coreNetworkArn?: string;
  /** The ID of a local gateway. */
  localGatewayId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisRouteTableRouteSchema: Schema<AnalysisRouteTableRoute> =
  s.object<AnalysisRouteTableRoute>(
    {
      destinationCidr: s.optional(s.string()),
      destinationPrefixListId: s.optional(s.string()),
      egressOnlyInternetGatewayId: s.optional(s.string()),
      gatewayId: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      natGatewayId: s.optional(s.string()),
      networkInterfaceId: s.optional(s.string()),
      origin: s.optional(s.string()),
      transitGatewayId: s.optional(s.string()),
      vpcPeeringConnectionId: s.optional(s.string()),
      state: s.optional(s.string()),
      carrierGatewayId: s.optional(s.string()),
      coreNetworkArn: s.optional(s.string()),
      localGatewayId: s.optional(s.string()),
      _keysMap: {
        destinationCidr: "DestinationCidr",
        destinationPrefixListId: "DestinationPrefixListId",
        egressOnlyInternetGatewayId: "EgressOnlyInternetGatewayId",
        gatewayId: "GatewayId",
        instanceId: "InstanceId",
        natGatewayId: "NatGatewayId",
        networkInterfaceId: "NetworkInterfaceId",
        origin: "Origin",
        transitGatewayId: "TransitGatewayId",
        vpcPeeringConnectionId: "VpcPeeringConnectionId",
        state: "State",
        carrierGatewayId: "CarrierGatewayId",
        coreNetworkArn: "CoreNetworkArn",
        localGatewayId: "LocalGatewayId",
      },
    },
    { additionalProperties: s.json() },
  );
