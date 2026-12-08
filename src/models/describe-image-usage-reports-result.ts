import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageUsageReportSchema, type ImageUsageReport } from "./image-usage-report.js";

export type DescribeImageUsageReportsResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** The image usage reports. */
  imageUsageReports?: ImageUsageReport[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImageUsageReportsResultSchema: Schema<DescribeImageUsageReportsResult> =
  s.object<DescribeImageUsageReportsResult>(
    {
      nextToken: s.optional(s.string()),
      imageUsageReports: s.optional(s.array(s.lazy(() => imageUsageReportSchema))),
      _keysMap: {
        nextToken: "NextToken",
        imageUsageReports: "ImageUsageReports",
      },
    },
    { additionalProperties: s.json() },
  );
