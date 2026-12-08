import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpEndpointAmazonElasticComputeCloudInstancesApiSchema,
  type HttpEndpointAmazonElasticComputeCloudInstancesApi,
} from "./http-endpoint-amazon-elastic-compute-cloud-instances-api.js";
import { httpProtocolIpv6Schema, type HttpProtocolIpv6 } from "./http-protocol-ipv6.js";
import { httpTokensSchema, type HttpTokens } from "./http-tokens.js";
import { instanceMetadataTagsSchema, type InstanceMetadataTags } from "./instance-metadata-tags.js";
import {
  stateInstanceMetadataOptionsResponseSchema,
  type StateInstanceMetadataOptionsResponse,
} from "./state-instance-metadata-options-response.js";

export type InstanceMetadataOptionsResponse = {
  /**
   * The state of the metadata option changes. pending - The metadata options are being updated and
   * the instance is not ready to process metadata traffic with the new selection. applied - The
   * metadata options have been successfully applied on the instance.
   */
  state?: StateInstanceMetadataOptionsResponse;
  /**
   * Indicates whether IMDSv2 is required. optional - IMDSv2 is optional, which means that you can
   * use either IMDSv2 or IMDSv1. required - IMDSv2 is required, which means that IMDSv1 is
   * disabled, and you must use IMDSv2.
   */
  httpTokens?: HttpTokens;
  /**
   * The maximum number of hops that the metadata token can travel. Possible values: Integers from 1
   * to 64
   */
  httpPutResponseHopLimit?: number;
  /**
   * Indicates whether the HTTP metadata endpoint on your instances is enabled or disabled. If the
   * value is disabled, you cannot access your instance metadata.
   */
  httpEndpoint?: HttpEndpointAmazonElasticComputeCloudInstancesApi;
  /**
   * Indicates whether the IPv6 endpoint for the instance metadata service is enabled or disabled.
   * Default: disabled
   */
  httpProtocolIpv6?: HttpProtocolIpv6;
  /**
   * Indicates whether access to instance tags from the instance metadata is enabled or disabled.
   * For more information, see View tags for your EC2 instances using instance metadata.
   */
  instanceMetadataTags?: InstanceMetadataTags;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceMetadataOptionsResponseSchema: Schema<InstanceMetadataOptionsResponse> =
  s.object<InstanceMetadataOptionsResponse>(
    {
      state: s.optional(s.lazy(() => stateInstanceMetadataOptionsResponseSchema)),
      httpTokens: s.optional(s.lazy(() => httpTokensSchema)),
      httpPutResponseHopLimit: s.optional(s.int()),
      httpEndpoint: s.optional(s.lazy(() => httpEndpointAmazonElasticComputeCloudInstancesApiSchema)),
      httpProtocolIpv6: s.optional(s.lazy(() => httpProtocolIpv6Schema)),
      instanceMetadataTags: s.optional(s.lazy(() => instanceMetadataTagsSchema)),
      _keysMap: {
        state: "State",
        httpTokens: "HttpTokens",
        httpPutResponseHopLimit: "HttpPutResponseHopLimit",
        httpEndpoint: "HttpEndpoint",
        httpProtocolIpv6: "HttpProtocolIpv6",
        instanceMetadataTags: "InstanceMetadataTags",
      },
    },
    { additionalProperties: s.json() },
  );
