import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpEndpointInstanceMetadataOptionsResponseSchema,
  type HttpEndpointInstanceMetadataOptionsResponse,
} from "./http-endpoint-instance-metadata-options-response.js";
import {
  httpProtocolIpv6InstanceMetadataOptionsResponseSchema,
  type HttpProtocolIpv6InstanceMetadataOptionsResponse,
} from "./http-protocol-ipv6-instance-metadata-options-response.js";
import {
  httpTokensInstanceMetadataOptionsResponseSchema,
  type HttpTokensInstanceMetadataOptionsResponse,
} from "./http-tokens-instance-metadata-options-response.js";
import {
  instanceMetadataTagsInstanceMetadataOptionsResponseSchema,
  type InstanceMetadataTagsInstanceMetadataOptionsResponse,
} from "./instance-metadata-tags-instance-metadata-options-response.js";
import { statePendingSchema, type StatePending } from "./state-pending.js";

export type InstanceMetadataOptionsResponseAmazonElasticComputeCloudOperationsApi = {
  /**
   * The state of the metadata option changes. pending - The metadata options are being updated and
   * the instance is not ready to process metadata traffic with the new selection. applied - The
   * metadata options have been successfully applied on the instance.
   */
  state?: StatePending;
  /**
   * Indicates whether IMDSv2 is required. optional - IMDSv2 is optional, which means that you can
   * use either IMDSv2 or IMDSv1. required - IMDSv2 is required, which means that IMDSv1 is
   * disabled, and you must use IMDSv2.
   */
  httpTokens?: HttpTokensInstanceMetadataOptionsResponse;
  /**
   * The maximum number of hops that the metadata token can travel. Possible values: Integers from 1
   * to 64
   */
  httpPutResponseHopLimit?: number;
  /**
   * Indicates whether the HTTP metadata endpoint on your instances is enabled or disabled. If the
   * value is disabled, you cannot access your instance metadata.
   */
  httpEndpoint?: HttpEndpointInstanceMetadataOptionsResponse;
  /**
   * Indicates whether the IPv6 endpoint for the instance metadata service is enabled or disabled.
   * Default: disabled
   */
  httpProtocolIpv6?: HttpProtocolIpv6InstanceMetadataOptionsResponse;
  /**
   * Indicates whether access to instance tags from the instance metadata is enabled or disabled.
   * For more information, see View tags for your EC2 instances using instance metadata.
   */
  instanceMetadataTags?: InstanceMetadataTagsInstanceMetadataOptionsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceMetadataOptionsResponseAmazonElasticComputeCloudOperationsApiSchema: Schema<InstanceMetadataOptionsResponseAmazonElasticComputeCloudOperationsApi> =
  s.object<InstanceMetadataOptionsResponseAmazonElasticComputeCloudOperationsApi>(
    {
      state: s.optional(s.lazy(() => statePendingSchema)),
      httpTokens: s.optional(s.lazy(() => httpTokensInstanceMetadataOptionsResponseSchema)),
      httpPutResponseHopLimit: s.optional(s.int()),
      httpEndpoint: s.optional(s.lazy(() => httpEndpointInstanceMetadataOptionsResponseSchema)),
      httpProtocolIpv6: s.optional(s.lazy(() => httpProtocolIpv6InstanceMetadataOptionsResponseSchema)),
      instanceMetadataTags: s.optional(
        s.lazy(() => instanceMetadataTagsInstanceMetadataOptionsResponseSchema),
      ),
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
