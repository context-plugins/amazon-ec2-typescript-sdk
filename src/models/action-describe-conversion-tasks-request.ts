import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeConversionTasksRequest = {
  /** @default "DescribeConversionTasks" */
  action?: "DescribeConversionTasks";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionDescribeConversionTasksRequestSchema: Schema<ActionDescribeConversionTasksRequest> =
  s.object<ActionDescribeConversionTasksRequest>(
    {
      action: s.defaulted(s.literal("DescribeConversionTasks"), "DescribeConversionTasks"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      conversionTaskIds: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        conversionTaskIds: "ConversionTaskIds",
      },
    },
    { additionalProperties: s.json() },
  );
