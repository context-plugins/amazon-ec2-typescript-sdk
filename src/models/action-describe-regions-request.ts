import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeRegionsRequest = {
  /** @default "DescribeRegions" */
  action?: "DescribeRegions";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The names of the Regions. You can specify any Regions, whether they are enabled and disabled
   * for your account.
   */
  regionNames?: string[];
  /**
   * Indicates whether to display all Regions, including Regions that are disabled for your account.
   */
  allRegions?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The filters. endpoint - The endpoint of the Region (for example, ec2.us-east-1.amazonaws.com).
   * opt-in-status - The opt-in status of the Region (opt-in-not-required | opted-in |
   * not-opted-in). region-name - The name of the Region (for example, us-east-1).
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeRegionsRequestSchema: Schema<ActionDescribeRegionsRequest> =
  s.object<ActionDescribeRegionsRequest>(
    {
      action: s.defaulted(s.literal("DescribeRegions"), "DescribeRegions"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      regionNames: s.optional(s.array(s.string())),
      allRegions: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        regionNames: "RegionNames",
        allRegions: "AllRegions",
        dryRun: "DryRun",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
