import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageUsageReportEntry = {
  /** The type of resource (ec2:Instance or ec2:LaunchTemplate). */
  resourceType?: string;
  /** The ID of the report. */
  reportId?: string;
  /** The number of times resources of this type reference this image in the account. */
  usageCount?: number;
  /** The ID of the account that uses the image. */
  accountId?: string;
  /** The ID of the image. */
  imageId?: string;
  /** The date and time the report creation was initiated. */
  reportCreationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageUsageReportEntrySchema: Schema<ImageUsageReportEntry> = s.object<ImageUsageReportEntry>(
  {
    resourceType: s.optional(s.string()),
    reportId: s.optional(s.string()),
    usageCount: s.optional(s.int()),
    accountId: s.optional(s.string()),
    imageId: s.optional(s.string()),
    reportCreationTime: s.optional(s.dateTime()),
    _keysMap: {
      resourceType: "ResourceType",
      reportId: "ReportId",
      usageCount: "UsageCount",
      accountId: "AccountId",
      imageId: "ImageId",
      reportCreationTime: "ReportCreationTime",
    },
  },
  { additionalProperties: s.json() },
);
