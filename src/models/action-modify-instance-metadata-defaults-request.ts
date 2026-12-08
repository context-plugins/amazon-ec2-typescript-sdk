import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpEndpointNopreferenceSchema,
  type HttpEndpointNopreference,
} from "./http-endpoint-nopreference.js";
import {
  httpTokensEnforcedNopreferenceSchema,
  type HttpTokensEnforcedNopreference,
} from "./http-tokens-enforced-nopreference.js";
import { httpTokensNopreferenceSchema, type HttpTokensNopreference } from "./http-tokens-nopreference.js";
import {
  instanceMetadataTagsNopreferenceSchema,
  type InstanceMetadataTagsNopreference,
} from "./instance-metadata-tags-nopreference.js";

export type ActionModifyInstanceMetadataDefaultsRequest = {
  /** @default "ModifyInstanceMetadataDefaults" */
  action?: "ModifyInstanceMetadataDefaults";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Indicates whether IMDSv2 is required. optional – IMDSv2 is optional, which means that you can
   * use either IMDSv2 or IMDSv1. required – IMDSv2 is required, which means that IMDSv1 is
   * disabled, and you must use IMDSv2.
   */
  httpTokens?: HttpTokensNopreference;
  /**
   * The maximum number of hops that the metadata token can travel. To indicate no preference,
   * specify -1. Possible values: Integers from 1 to 64, and -1 to indicate no preference
   */
  httpPutResponseHopLimit?: number;
  /**
   * Enables or disables the IMDS endpoint on an instance. When disabled, the instance metadata
   * can't be accessed.
   */
  httpEndpoint?: HttpEndpointNopreference;
  /**
   * Enables or disables access to an instance's tags from the instance metadata. For more
   * information, see View tags for your EC2 instances using instance metadata in the Amazon EC2
   * User Guide.
   */
  instanceMetadataTags?: InstanceMetadataTagsNopreference;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Specifies whether to enforce the requirement of IMDSv2 on an instance at the time of launch.
   * When enforcement is enabled, the instance can't launch unless IMDSv2 (HttpTokens) is set to
   * required. For more information, see Enforce IMDSv2 at the account level in the Amazon EC2 User
   * Guide.
   */
  httpTokensEnforced?: HttpTokensEnforcedNopreference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyInstanceMetadataDefaultsRequestSchema: Schema<ActionModifyInstanceMetadataDefaultsRequest> =
  s.object<ActionModifyInstanceMetadataDefaultsRequest>(
    {
      action: s.defaulted(s.literal("ModifyInstanceMetadataDefaults"), "ModifyInstanceMetadataDefaults"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      httpTokens: s.optional(s.lazy(() => httpTokensNopreferenceSchema)),
      httpPutResponseHopLimit: s.optional(s.int()),
      httpEndpoint: s.optional(s.lazy(() => httpEndpointNopreferenceSchema)),
      instanceMetadataTags: s.optional(s.lazy(() => instanceMetadataTagsNopreferenceSchema)),
      dryRun: s.optional(s.boolean()),
      httpTokensEnforced: s.optional(s.lazy(() => httpTokensEnforcedNopreferenceSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        httpTokens: "HttpTokens",
        httpPutResponseHopLimit: "HttpPutResponseHopLimit",
        httpEndpoint: "HttpEndpoint",
        instanceMetadataTags: "InstanceMetadataTags",
        dryRun: "DryRun",
        httpTokensEnforced: "HttpTokensEnforced",
      },
    },
    { additionalProperties: s.json() },
  );
