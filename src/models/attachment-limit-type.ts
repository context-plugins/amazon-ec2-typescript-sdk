import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the instance type features a shared or dedicated Amazon EBS volume attachment
 * limit. For more information, see Amazon EBS volume limits for Amazon EC2 instances in the Amazon
 * EC2 User Guide.
 */
export const AttachmentLimitType = {
  Shared: "shared",
  Dedicated: "dedicated",
} as const;
export type AttachmentLimitType =
  | (typeof AttachmentLimitType)[keyof typeof AttachmentLimitType]
  | (string & {});

export const attachmentLimitTypeSchema: EnumSchema<AttachmentLimitType> =
  s.enumOf<AttachmentLimitType>(AttachmentLimitType);
