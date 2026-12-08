import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudLocalGatewayRouteApiSchema,
  type StateAmazonElasticComputeCloudLocalGatewayRouteApi,
} from "./state-amazon-elastic-compute-cloud-local-gateway-route-api.js";
import {
  typeAmazonElasticComputeCloudLocalGatewayRouteApiSchema,
  type TypeAmazonElasticComputeCloudLocalGatewayRouteApi,
} from "./type-amazon-elastic-compute-cloud-local-gateway-route-api.js";

export type LocalGatewayRoute = {
  /** The CIDR block used for destination matches. */
  destinationCidrBlock?: string;
  /** The ID of the virtual interface group. */
  localGatewayVirtualInterfaceGroupId?: string;
  /** The route type. */
  type?: TypeAmazonElasticComputeCloudLocalGatewayRouteApi;
  /** The state of the route. */
  state?: StateAmazonElasticComputeCloudLocalGatewayRouteApi;
  /** The ID of the local gateway route table. */
  localGatewayRouteTableId?: string;
  /** The Amazon Resource Name (ARN) of the local gateway route table. */
  localGatewayRouteTableArn?: string;
  /** The ID of the Amazon Web Services account that owns the local gateway route. */
  ownerId?: string;
  /** The ID of the subnet. */
  subnetId?: string;
  /** The ID of the customer-owned address pool. */
  coipPoolId?: string;
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /** The ID of the prefix list. */
  destinationPrefixListId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localGatewayRouteSchema: Schema<LocalGatewayRoute> = s.object<LocalGatewayRoute>(
  {
    destinationCidrBlock: s.optional(s.string()),
    localGatewayVirtualInterfaceGroupId: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeAmazonElasticComputeCloudLocalGatewayRouteApiSchema)),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudLocalGatewayRouteApiSchema)),
    localGatewayRouteTableId: s.optional(s.string()),
    localGatewayRouteTableArn: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    coipPoolId: s.optional(s.string()),
    networkInterfaceId: s.optional(s.string()),
    destinationPrefixListId: s.optional(s.string()),
    _keysMap: {
      destinationCidrBlock: "DestinationCidrBlock",
      localGatewayVirtualInterfaceGroupId: "LocalGatewayVirtualInterfaceGroupId",
      type: "Type",
      state: "State",
      localGatewayRouteTableId: "LocalGatewayRouteTableId",
      localGatewayRouteTableArn: "LocalGatewayRouteTableArn",
      ownerId: "OwnerId",
      subnetId: "SubnetId",
      coipPoolId: "CoipPoolId",
      networkInterfaceId: "NetworkInterfaceId",
      destinationPrefixListId: "DestinationPrefixListId",
    },
  },
  { additionalProperties: s.json() },
);
