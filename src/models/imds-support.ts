import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If v2.0, it indicates that IMDSv2 is specified in the AMI. Instances launched from this AMI will
 * have HttpTokens automatically set to required so that, by default, the instance requires that
 * IMDSv2 is used when requesting instance metadata. In addition, HttpPutResponseHopLimit is set to
 * 2. For more information, see Configure the AMI in the Amazon EC2 User Guide.
 */
export const ImdsSupport = {
  V20: "v2.0",
} as const;
export type ImdsSupport = (typeof ImdsSupport)[keyof typeof ImdsSupport] | (string & {});

export const imdsSupportSchema: EnumSchema<ImdsSupport> = s.enumOf<ImdsSupport>(ImdsSupport);
