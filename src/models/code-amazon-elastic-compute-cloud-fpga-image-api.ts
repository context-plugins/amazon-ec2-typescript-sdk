import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state. The following are the possible values: pending - AFI bitstream generation is in
 * progress. available - The AFI is available for use. failed - AFI bitstream generation failed.
 * unavailable - The AFI is no longer available for use.
 */
export const CodeAmazonElasticComputeCloudFpgaImageApi = {
  Pending: "pending",
  Failed: "failed",
  Available: "available",
  Unavailable: "unavailable",
} as const;
export type CodeAmazonElasticComputeCloudFpgaImageApi =
  | (typeof CodeAmazonElasticComputeCloudFpgaImageApi)[keyof typeof CodeAmazonElasticComputeCloudFpgaImageApi]
  | (string & {});

export const codeAmazonElasticComputeCloudFpgaImageApiSchema: EnumSchema<CodeAmazonElasticComputeCloudFpgaImageApi> =
  s.enumOf<CodeAmazonElasticComputeCloudFpgaImageApi>(CodeAmazonElasticComputeCloudFpgaImageApi);
