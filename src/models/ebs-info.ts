import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentLimitTypeSchema, type AttachmentLimitType } from "./attachment-limit-type.js";
import { ebsCardInfoSchema, type EbsCardInfo } from "./ebs-card-info.js";
import { ebsOptimizedInfoSchema, type EbsOptimizedInfo } from "./ebs-optimized-info.js";
import { ebsOptimizedSupportSchema, type EbsOptimizedSupport } from "./ebs-optimized-support.js";
import {
  encryptionSupportEbsInfoSchema,
  type EncryptionSupportEbsInfo,
} from "./encryption-support-ebs-info.js";
import { nvmeSupportSchema, type NvmeSupport } from "./nvme-support.js";

export type EbsInfo = {
  /**
   * Indicates whether the instance type is Amazon EBS-optimized. For more information, see Amazon
   * EBS-optimized instances in Amazon EC2 User Guide.
   */
  ebsOptimizedSupport?: EbsOptimizedSupport;
  /** Indicates whether Amazon EBS encryption is supported. */
  encryptionSupport?: EncryptionSupportEbsInfo;
  ebsOptimizedInfo?: EbsOptimizedInfo;
  /** Indicates whether non-volatile memory express (NVMe) is supported. */
  nvmeSupport?: NvmeSupport;
  /**
   * Indicates the maximum number of Amazon EBS volumes that can be attached to the instance type.
   * For more information, see Amazon EBS volume limits for Amazon EC2 instances in the Amazon EC2
   * User Guide.
   */
  maximumEbsAttachments?: number;
  /**
   * Indicates whether the instance type features a shared or dedicated Amazon EBS volume attachment
   * limit. For more information, see Amazon EBS volume limits for Amazon EC2 instances in the
   * Amazon EC2 User Guide.
   */
  attachmentLimitType?: AttachmentLimitType;
  /** Indicates the number of EBS cards supported by the instance type. */
  maximumEbsCards?: number;
  /** Describes the EBS cards available for the instance type. */
  ebsCards?: EbsCardInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsInfoSchema: Schema<EbsInfo> = s.object<EbsInfo>(
  {
    ebsOptimizedSupport: s.optional(s.lazy(() => ebsOptimizedSupportSchema)),
    encryptionSupport: s.optional(s.lazy(() => encryptionSupportEbsInfoSchema)),
    ebsOptimizedInfo: s.optional(s.lazy(() => ebsOptimizedInfoSchema)),
    nvmeSupport: s.optional(s.lazy(() => nvmeSupportSchema)),
    maximumEbsAttachments: s.optional(s.int()),
    attachmentLimitType: s.optional(s.lazy(() => attachmentLimitTypeSchema)),
    maximumEbsCards: s.optional(s.int()),
    ebsCards: s.optional(s.array(s.lazy(() => ebsCardInfoSchema))),
    _keysMap: {
      ebsOptimizedSupport: "EbsOptimizedSupport",
      encryptionSupport: "EncryptionSupport",
      ebsOptimizedInfo: "EbsOptimizedInfo",
      nvmeSupport: "NvmeSupport",
      maximumEbsAttachments: "MaximumEbsAttachments",
      attachmentLimitType: "AttachmentLimitType",
      maximumEbsCards: "MaximumEbsCards",
      ebsCards: "EbsCards",
    },
  },
  { additionalProperties: s.json() },
);
