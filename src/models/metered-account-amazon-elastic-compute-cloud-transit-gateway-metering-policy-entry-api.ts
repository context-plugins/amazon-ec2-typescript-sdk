import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Amazon Web Services account ID to which the metered traffic should be attributed. */
export const MeteredAccountAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi = {
  SourceAttachmentOwner: "source-attachment-owner",
  DestinationAttachmentOwner: "destination-attachment-owner",
  TransitGatewayOwner: "transit-gateway-owner",
} as const;
export type MeteredAccountAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi =
  | (typeof MeteredAccountAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi)[keyof typeof MeteredAccountAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi]
  | (string & {});

export const meteredAccountAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApiSchema: EnumSchema<MeteredAccountAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi> =
  s.enumOf<MeteredAccountAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi>(
    MeteredAccountAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi,
  );
