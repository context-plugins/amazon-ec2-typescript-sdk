import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  typeAmazonElasticComputeCloudTrafficMirrorTargetApiSchema,
  type TypeAmazonElasticComputeCloudTrafficMirrorTargetApi,
} from "./type-amazon-elastic-compute-cloud-traffic-mirror-target-api.js";

export type TrafficMirrorTarget = {
  /** The ID of the Traffic Mirror target. */
  trafficMirrorTargetId?: string;
  /** The network interface ID that is attached to the target. */
  networkInterfaceId?: string;
  /** The Amazon Resource Name (ARN) of the Network Load Balancer. */
  networkLoadBalancerArn?: string;
  /** The type of Traffic Mirror target. */
  type?: TypeAmazonElasticComputeCloudTrafficMirrorTargetApi;
  /** Information about the Traffic Mirror target. */
  description?: string;
  /** The ID of the account that owns the Traffic Mirror target. */
  ownerId?: string;
  /** The tags assigned to the Traffic Mirror target. */
  tags?: Tag[];
  /** The ID of the Gateway Load Balancer endpoint. */
  gatewayLoadBalancerEndpointId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficMirrorTargetSchema: Schema<TrafficMirrorTarget> = s.object<TrafficMirrorTarget>(
  {
    trafficMirrorTargetId: s.optional(s.string()),
    networkInterfaceId: s.optional(s.string()),
    networkLoadBalancerArn: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeAmazonElasticComputeCloudTrafficMirrorTargetApiSchema)),
    description: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    gatewayLoadBalancerEndpointId: s.optional(s.string()),
    _keysMap: {
      trafficMirrorTargetId: "TrafficMirrorTargetId",
      networkInterfaceId: "NetworkInterfaceId",
      networkLoadBalancerArn: "NetworkLoadBalancerArn",
      type: "Type",
      description: "Description",
      ownerId: "OwnerId",
      tags: "Tags",
      gatewayLoadBalancerEndpointId: "GatewayLoadBalancerEndpointId",
    },
  },
  { additionalProperties: s.json() },
);
