import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpEndpointInstanceMetadataOptionsRequestSchema,
  type HttpEndpointInstanceMetadataOptionsRequest,
} from "./http-endpoint-instance-metadata-options-request.js";
import {
  httpProtocolIpv6InstanceMetadataOptionsRequestSchema,
  type HttpProtocolIpv6InstanceMetadataOptionsRequest,
} from "./http-protocol-ipv6-instance-metadata-options-request.js";
import {
  httpTokensInstanceMetadataOptionsRequestSchema,
  type HttpTokensInstanceMetadataOptionsRequest,
} from "./http-tokens-instance-metadata-options-request.js";
import {
  instanceMetadataTagsInstanceMetadataOptionsRequestSchema,
  type InstanceMetadataTagsInstanceMetadataOptionsRequest,
} from "./instance-metadata-tags-instance-metadata-options-request.js";

export type InstanceMetadataOptionsRequest = {
  /**
   * Indicates whether IMDSv2 is required. optional - IMDSv2 is optional, which means that you can
   * use either IMDSv2 or IMDSv1. required - IMDSv2 is required, which means that IMDSv1 is
   * disabled, and you must use IMDSv2. Default: If the value of ImdsSupport for the Amazon Machine
   * Image (AMI) for your instance is v2.0 and the account level default is set to no-preference,
   * the default is required. If the value of ImdsSupport for the Amazon Machine Image (AMI) for
   * your instance is v2.0, but the account level default is set to V1 or V2, the default is
   * optional. The default value can also be affected by
   */
  httpTokens?: HttpTokensInstanceMetadataOptionsRequest;
  /**
   * The maximum number of hops that the metadata token can travel. Possible values: Integers from 1
   * to 64
   */
  httpPutResponseHopLimit?: number;
  /**
   * Enables or disables the HTTP metadata endpoint on your instances. If you specify a value of
   * disabled, you cannot access your instance metadata. Default: enabled
   */
  httpEndpoint?: HttpEndpointInstanceMetadataOptionsRequest;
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

export const instanceMetadataOptionsRequestSchema: Schema<InstanceMetadataOptionsRequest> =
  s.object<InstanceMetadataOptionsRequest>(
    {
      httpTokens: s.optional(s.lazy(() => httpTokensInstanceMetadataOptionsRequestSchema)),
      httpPutResponseHopLimit: s.optional(s.int()),
      httpEndpoint: s.optional(s.lazy(() => httpEndpointInstanceMetadataOptionsRequestSchema)),
      httpProtocolIpv6: s.optional(s.lazy(() => httpProtocolIpv6InstanceMetadataOptionsRequestSchema)),
      instanceMetadataTags: s.optional(
        s.lazy(() => instanceMetadataTagsInstanceMetadataOptionsRequestSchema),
      ),
      _keysMap: {
        httpTokens: "HttpTokens",
        httpPutResponseHopLimit: "HttpPutResponseHopLimit",
        httpEndpoint: "HttpEndpoint",
        httpProtocolIpv6: "HttpProtocolIpv6",
        instanceMetadataTags: "InstanceMetadataTags",
      },
    },
    { additionalProperties: s.json() },
  );
