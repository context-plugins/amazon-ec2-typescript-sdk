import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeVerifiedAccessInstanceLoggingConfigurationsRequest = {
  /** @default "DescribeVerifiedAccessInstanceLoggingConfigurations" */
  action?: "DescribeVerifiedAccessInstanceLoggingConfigurations";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the Verified Access instances. */
  verifiedAccessInstanceIds?: string[];
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** One or more filters. Filter names and values are case-sensitive. */
  filters?: Filter[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeVerifiedAccessInstanceLoggingConfigurationsRequestSchema: Schema<ActionDescribeVerifiedAccessInstanceLoggingConfigurationsRequest> =
  s.object<ActionDescribeVerifiedAccessInstanceLoggingConfigurationsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeVerifiedAccessInstanceLoggingConfigurations"),
        "DescribeVerifiedAccessInstanceLoggingConfigurations",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      verifiedAccessInstanceIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        verifiedAccessInstanceIds: "VerifiedAccessInstanceIds",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filters: "Filters",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
