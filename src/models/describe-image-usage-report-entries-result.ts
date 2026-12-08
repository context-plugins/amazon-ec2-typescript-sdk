import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageUsageReportEntrySchema, type ImageUsageReportEntry } from "./image-usage-report-entry.js";

export type DescribeImageUsageReportEntriesResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** The content of the usage reports. */
  imageUsageReportEntries?: ImageUsageReportEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImageUsageReportEntriesResultSchema: Schema<DescribeImageUsageReportEntriesResult> =
  s.object<DescribeImageUsageReportEntriesResult>(
    {
      nextToken: s.optional(s.string()),
      imageUsageReportEntries: s.optional(s.array(s.lazy(() => imageUsageReportEntrySchema))),
      _keysMap: {
        nextToken: "NextToken",
        imageUsageReportEntries: "ImageUsageReportEntries",
      },
    },
    { additionalProperties: s.json() },
  );
