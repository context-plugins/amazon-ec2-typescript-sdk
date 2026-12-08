import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { creationDateConditionSchema, type CreationDateCondition } from "./creation-date-condition.js";
import {
  deprecationTimeConditionSchema,
  type DeprecationTimeCondition,
} from "./deprecation-time-condition.js";
import {
  imageWatermarkFilterResponseSchema,
  type ImageWatermarkFilterResponse,
} from "./image-watermark-filter-response.js";
import { scanResultConditionSchema, type ScanResultCondition } from "./scan-result-condition.js";

export type ImageCriterion = {
  /**
   * The image providers whose images are allowed. Possible values: amazon: Allow AMIs created by
   * Amazon or verified providers. aws-marketplace: Allow AMIs created by verified providers in the
   * Amazon Web Services Marketplace. aws-backup-vault: Allow AMIs created by Amazon Web Services
   * Backup. 12-digit account ID: Allow AMIs created by this account. One or more account IDs can be
   * specified. none: Allow AMIs created by your own account only. Maximum: 200 values
   */
  imageProviders?: string[];
  /**
   * The Amazon Web Services Marketplace product codes for allowed images. Length: 1-25 characters
   * Valid characters: Letters (A–Z, a–z) and numbers (0–9) Maximum: 50 values
   */
  marketplaceProductCodes?: string[];
  /**
   * The names of allowed images. Names can include wildcards (? and *). Length: 1–128 characters.
   * With ?, the minimum is 3 characters. Valid characters: Letters: A–Z, a–z Numbers: 0–9 Special
   * characters: ( ) [ ] . / - ' \@ _ * ? Spaces Maximum: 50 values
   */
  imageNames?: string[];
  deprecationTimeCondition?: DeprecationTimeCondition;
  creationDateCondition?: CreationDateCondition;
  /**
   * The watermark criteria that an AMI must match to be allowed. An AMI is allowed if it carries at
   * least one watermark that satisfies an ImageWatermarkFilter. A watermark satisfies a filter when
   * all specified fields in the ImageWatermarkFilter match the corresponding values on the
   * watermark of the AMI. Maximum: 50 values
   */
  imageWatermarks?: ImageWatermarkFilterResponse[];
  scanResultCondition?: ScanResultCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageCriterionSchema: Schema<ImageCriterion> = s.object<ImageCriterion>(
  {
    imageProviders: s.optional(s.array(s.string())),
    marketplaceProductCodes: s.optional(s.array(s.string())),
    imageNames: s.optional(s.array(s.string())),
    deprecationTimeCondition: s.optional(s.lazy(() => deprecationTimeConditionSchema)),
    creationDateCondition: s.optional(s.lazy(() => creationDateConditionSchema)),
    imageWatermarks: s.optional(s.array(s.lazy(() => imageWatermarkFilterResponseSchema))),
    scanResultCondition: s.optional(s.lazy(() => scanResultConditionSchema)),
    _keysMap: {
      imageProviders: "ImageProviders",
      marketplaceProductCodes: "MarketplaceProductCodes",
      imageNames: "ImageNames",
      deprecationTimeCondition: "DeprecationTimeCondition",
      creationDateCondition: "CreationDateCondition",
      imageWatermarks: "ImageWatermarks",
      scanResultCondition: "ScanResultCondition",
    },
  },
  { additionalProperties: s.json() },
);
