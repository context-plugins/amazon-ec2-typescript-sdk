import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of Traffic Mirror target. */
export const TypeAmazonElasticComputeCloudTrafficMirrorTargetApi = {
  NetworkInterface: "network-interface",
  NetworkLoadBalancer: "network-load-balancer",
  GatewayLoadBalancerEndpoint: "gateway-load-balancer-endpoint",
} as const;
export type TypeAmazonElasticComputeCloudTrafficMirrorTargetApi =
  | (typeof TypeAmazonElasticComputeCloudTrafficMirrorTargetApi)[keyof typeof TypeAmazonElasticComputeCloudTrafficMirrorTargetApi]
  | (string & {});

export const typeAmazonElasticComputeCloudTrafficMirrorTargetApiSchema: EnumSchema<TypeAmazonElasticComputeCloudTrafficMirrorTargetApi> =
  s.enumOf<TypeAmazonElasticComputeCloudTrafficMirrorTargetApi>(
    TypeAmazonElasticComputeCloudTrafficMirrorTargetApi,
  );
