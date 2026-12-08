import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RemoveFieldAmazonElasticComputeCloudTrafficMirrorSessionApi = {
  PacketLength: "packet-length",
  Description: "description",
  VirtualNetworkId: "virtual-network-id",
} as const;
export type RemoveFieldAmazonElasticComputeCloudTrafficMirrorSessionApi =
  | (typeof RemoveFieldAmazonElasticComputeCloudTrafficMirrorSessionApi)[keyof typeof RemoveFieldAmazonElasticComputeCloudTrafficMirrorSessionApi]
  | (string & {});

export const removeFieldAmazonElasticComputeCloudTrafficMirrorSessionApiSchema: EnumSchema<RemoveFieldAmazonElasticComputeCloudTrafficMirrorSessionApi> =
  s.enumOf<RemoveFieldAmazonElasticComputeCloudTrafficMirrorSessionApi>(
    RemoveFieldAmazonElasticComputeCloudTrafficMirrorSessionApi,
  );
