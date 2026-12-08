import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether IMDSv2 is required. optional - IMDSv2 is optional, which means that you can use
 * either IMDSv2 or IMDSv1. required - IMDSv2 is required, which means that IMDSv1 is disabled, and
 * you must use IMDSv2.
 */
export const HttpTokensInstanceMetadataOptionsResponse = {
  Optional: "optional",
  Required: "required",
} as const;
export type HttpTokensInstanceMetadataOptionsResponse =
  | (typeof HttpTokensInstanceMetadataOptionsResponse)[keyof typeof HttpTokensInstanceMetadataOptionsResponse]
  | (string & {});

export const httpTokensInstanceMetadataOptionsResponseSchema: EnumSchema<HttpTokensInstanceMetadataOptionsResponse> =
  s.enumOf<HttpTokensInstanceMetadataOptionsResponse>(HttpTokensInstanceMetadataOptionsResponse);
