import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the instance type is Amazon EBS-optimized. For more information, see Amazon
 * EBS-optimized instances in Amazon EC2 User Guide.
 */
export const EbsOptimizedSupport = {
  Unsupported: "unsupported",
  Supported: "supported",
  Default: "default",
} as const;
export type EbsOptimizedSupport =
  | (typeof EbsOptimizedSupport)[keyof typeof EbsOptimizedSupport]
  | (string & {});

export const ebsOptimizedSupportSchema: EnumSchema<EbsOptimizedSupport> =
  s.enumOf<EbsOptimizedSupport>(EbsOptimizedSupport);
