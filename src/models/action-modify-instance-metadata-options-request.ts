import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpEndpointVariantVnhdgfSchema,
  type HttpEndpointVariantVnhdgf,
} from "./http-endpoint-variant-vnhdgf.js";
import {
  httpProtocolIpv6VariantRrlnkxSchema,
  type HttpProtocolIpv6VariantRrlnkx,
} from "./http-protocol-ipv6-variant-rrlnkx.js";
import { httpTokensVariantOkwwhmSchema, type HttpTokensVariantOkwwhm } from "./http-tokens-variant-okwwhm.js";
import {
  instanceMetadataTagsVariantWrqkneSchema,
  type InstanceMetadataTagsVariantWrqkne,
} from "./instance-metadata-tags-variant-wrqkne.js";

export type ActionModifyInstanceMetadataOptionsRequest = {
  /** @default "ModifyInstanceMetadataOptions" */
  action?: "ModifyInstanceMetadataOptions";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the instance. */
  instanceId: string;
  /**
   * Indicates whether IMDSv2 is required. optional - IMDSv2 is optional. You can choose whether to
   * send a session token in your instance metadata retrieval requests. If you retrieve IAM role
   * credentials without a session token, you receive the IMDSv1 role credentials. If you retrieve
   * IAM role credentials using a valid session token, you receive the IMDSv2 role credentials.
   * required - IMDSv2 is required. You must send a session token in your instance metadata
   * retrieval requests. With this option, retrieving the IAM role credentials always returns IMDSv2
   * credentials; IMDSv1 credentials are not avail
   */
  httpTokens?: HttpTokensVariantOkwwhm;
  /**
   * The desired HTTP PUT response hop limit for instance metadata requests. The larger the number,
   * the further instance metadata requests can travel. If no parameter is specified, the existing
   * state is maintained. Possible values: Integers from 1 to 64
   */
  httpPutResponseHopLimit?: number;
  /**
   * Enables or disables the HTTP metadata endpoint on your instances. If this parameter is not
   * specified, the existing state is maintained. If you specify a value of disabled, you cannot
   * access your instance metadata.
   */
  httpEndpoint?: HttpEndpointVariantVnhdgf;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Enables or disables the IPv6 endpoint for the instance metadata service. Applies only if you
   * enabled the HTTP metadata endpoint.
   */
  httpProtocolIpv6?: HttpProtocolIpv6VariantRrlnkx;
  /**
   * Set to enabled to allow access to instance tags from the instance metadata. Set to disabled to
   * turn off access to instance tags from the instance metadata. For more information, see View
   * tags for your EC2 instances using instance metadata.
   */
  instanceMetadataTags?: InstanceMetadataTagsVariantWrqkne;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyInstanceMetadataOptionsRequestSchema: Schema<ActionModifyInstanceMetadataOptionsRequest> =
  s.object<ActionModifyInstanceMetadataOptionsRequest>(
    {
      action: s.defaulted(s.literal("ModifyInstanceMetadataOptions"), "ModifyInstanceMetadataOptions"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceId: s.string(),
      httpTokens: s.optional(s.lazy(() => httpTokensVariantOkwwhmSchema)),
      httpPutResponseHopLimit: s.optional(s.int()),
      httpEndpoint: s.optional(s.lazy(() => httpEndpointVariantVnhdgfSchema)),
      dryRun: s.optional(s.boolean()),
      httpProtocolIpv6: s.optional(s.lazy(() => httpProtocolIpv6VariantRrlnkxSchema)),
      instanceMetadataTags: s.optional(s.lazy(() => instanceMetadataTagsVariantWrqkneSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceId: "InstanceId",
        httpTokens: "HttpTokens",
        httpPutResponseHopLimit: "HttpPutResponseHopLimit",
        httpEndpoint: "HttpEndpoint",
        dryRun: "DryRun",
        httpProtocolIpv6: "HttpProtocolIpv6",
        instanceMetadataTags: "InstanceMetadataTags",
      },
    },
    { additionalProperties: s.json() },
  );
