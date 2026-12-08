import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonElasticComputeCloudFpgaImageApiSchema,
  type CodeAmazonElasticComputeCloudFpgaImageApi,
} from "./code-amazon-elastic-compute-cloud-fpga-image-api.js";

export type FpgaImageState = {
  /**
   * The state. The following are the possible values: pending - AFI bitstream generation is in
   * progress. available - The AFI is available for use. failed - AFI bitstream generation failed.
   * unavailable - The AFI is no longer available for use.
   */
  code?: CodeAmazonElasticComputeCloudFpgaImageApi;
  /** If the state is failed, this is the error message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fpgaImageStateSchema: Schema<FpgaImageState> = s.object<FpgaImageState>(
  {
    code: s.optional(s.lazy(() => codeAmazonElasticComputeCloudFpgaImageApiSchema)),
    message: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
