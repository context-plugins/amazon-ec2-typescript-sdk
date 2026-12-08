import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeConversionTasksRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The conversion task IDs. */
  conversionTaskIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConversionTasksRequestSchema: Schema<DescribeConversionTasksRequest> =
  s.object<DescribeConversionTasksRequest>(
    {
      dryRun: s.optional(s.boolean()),
      conversionTaskIds: s.optional(s.array(s.string())),
      _keysMap: {
        dryRun: "DryRun",
        conversionTaskIds: "ConversionTaskIds",
      },
    },
    { additionalProperties: s.json() },
  );
