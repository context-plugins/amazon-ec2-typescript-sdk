import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether IMDSv2 is required. optional - IMDSv2 is optional, which means that you can use
 * either IMDSv2 or IMDSv1. required - IMDSv2 is required, which means that IMDSv1 is disabled, and
 * you must use IMDSv2. Default: If the value of ImdsSupport for the Amazon Machine Image (AMI) for
 * your instance is v2.0 and the account level default is set to no-preference, the default is
 * required. If the value of ImdsSupport for the Amazon Machine Image (AMI) for your instance is
 * v2.0, but the account level default is set to V1 or V2, the default is optional. The default
 * value can also be affected by
 */
export const HttpTokensInstanceMetadataOptionsRequest = {
  Optional: "optional",
  Required: "required",
} as const;
export type HttpTokensInstanceMetadataOptionsRequest =
  | (typeof HttpTokensInstanceMetadataOptionsRequest)[keyof typeof HttpTokensInstanceMetadataOptionsRequest]
  | (string & {});

export const httpTokensInstanceMetadataOptionsRequestSchema: EnumSchema<HttpTokensInstanceMetadataOptionsRequest> =
  s.enumOf<HttpTokensInstanceMetadataOptionsRequest>(HttpTokensInstanceMetadataOptionsRequest);
