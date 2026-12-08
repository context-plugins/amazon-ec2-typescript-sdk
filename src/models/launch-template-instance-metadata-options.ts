import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpEndpointAmazonElasticComputeCloudLaunchTemplateVersionApiSchema,
  type HttpEndpointAmazonElasticComputeCloudLaunchTemplateVersionApi,
} from "./http-endpoint-amazon-elastic-compute-cloud-launch-template-version-api.js";
import {
  httpProtocolIpv6InstanceMetadataOptionsRequestSchema,
  type HttpProtocolIpv6InstanceMetadataOptionsRequest,
} from "./http-protocol-ipv6-instance-metadata-options-request.js";
import {
  httpTokensAmazonElasticComputeCloudLaunchTemplateVersionApiSchema,
  type HttpTokensAmazonElasticComputeCloudLaunchTemplateVersionApi,
} from "./http-tokens-amazon-elastic-compute-cloud-launch-template-version-api.js";
import {
  instanceMetadataTagsInstanceMetadataOptionsRequestSchema,
  type InstanceMetadataTagsInstanceMetadataOptionsRequest,
} from "./instance-metadata-tags-instance-metadata-options-request.js";
import {
  stateInstanceMetadataOptionsResponseSchema,
  type StateInstanceMetadataOptionsResponse,
} from "./state-instance-metadata-options-response.js";

export type LaunchTemplateInstanceMetadataOptions = {
  /**
   * The state of the metadata option changes. pending - The metadata options are being updated and
   * the instance is not ready to process metadata traffic with the new selection. applied - The
   * metadata options have been successfully applied on the instance.
   */
  state?: StateInstanceMetadataOptionsResponse;
  /**
   * Indicates whether IMDSv2 is required. optional - IMDSv2 is optional. You can choose whether to
   * send a session token in your instance metadata retrieval requests. If you retrieve IAM role
   * credentials without a session token, you receive the IMDSv1 role credentials. If you retrieve
   * IAM role credentials using a valid session token, you receive the IMDSv2 role credentials.
   * required - IMDSv2 is required. You must send a session token in your instance metadata
   * retrieval requests. With this option, retrieving the IAM role credentials always returns IMDSv2
   * credentials; IMDSv1 credentials are not avail
   */
  httpTokens?: HttpTokensAmazonElasticComputeCloudLaunchTemplateVersionApi;
  /**
   * The desired HTTP PUT response hop limit for instance metadata requests. The larger the number,
   * the further instance metadata requests can travel. Possible values: Integers from 1 to 64
   */
  httpPutResponseHopLimit?: number;
  /**
   * Enables or disables the HTTP metadata endpoint on your instances. If the parameter is not
   * specified, the default state is enabled. If you specify a value of disabled, you will not be
   * able to access your instance metadata.
   */
  httpEndpoint?: HttpEndpointAmazonElasticComputeCloudLaunchTemplateVersionApi;
  /** Enables or disables the IPv6 endpoint for the instance metadata service. Default: disabled */
  httpProtocolIpv6?: HttpProtocolIpv6InstanceMetadataOptionsRequest;
  /**
   * Set to enabled to allow access to instance tags from the instance metadata. Set to disabled to
   * turn off access to instance tags from the instance metadata. For more information, see View
   * tags for your EC2 instances using instance metadata. Default: disabled
   */
  instanceMetadataTags?: InstanceMetadataTagsInstanceMetadataOptionsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateInstanceMetadataOptionsSchema: Schema<LaunchTemplateInstanceMetadataOptions> =
  s.object<LaunchTemplateInstanceMetadataOptions>(
    {
      state: s.optional(s.lazy(() => stateInstanceMetadataOptionsResponseSchema)),
      httpTokens: s.optional(s.lazy(() => httpTokensAmazonElasticComputeCloudLaunchTemplateVersionApiSchema)),
      httpPutResponseHopLimit: s.optional(s.int()),
      httpEndpoint: s.optional(
        s.lazy(() => httpEndpointAmazonElasticComputeCloudLaunchTemplateVersionApiSchema),
      ),
      httpProtocolIpv6: s.optional(s.lazy(() => httpProtocolIpv6InstanceMetadataOptionsRequestSchema)),
      instanceMetadataTags: s.optional(
        s.lazy(() => instanceMetadataTagsInstanceMetadataOptionsRequestSchema),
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
