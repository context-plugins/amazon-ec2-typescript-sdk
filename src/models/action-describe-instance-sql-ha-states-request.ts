import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeInstanceSqlHaStatesRequest = {
  /** @default "DescribeInstanceSqlHaStates" */
  action?: "DescribeInstanceSqlHaStates";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The IDs of the SQL Server High Availability instances to describe. If omitted, the API returns
   * SQL Server High Availability states for all SQL Server High Availability instances.
   */
  instanceIds?: string[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return for the request in a single page. The remaining results
   * can be seen by sending another request with the returned nextToken value.
   */
  maxResults?: number;
  /**
   * One or more filters to apply to the results. Supported filters include: tag: - The tag key and
   * value pair assigned to the instance. For example, to find all instances tagged with
   * Owner:TeamA, specify tag:Owner for the filter name and TeamA for the filter value. tag-key -
   * The tag key assigned to the instance. haStatus - The SQL Server High Availability status of the
   * SQL Server High Availability instance (processing | active | standby | invalid).
   * sqlServerLicenseUsage - The license type for the SQL Server license (full | waived).
   */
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

export const actionDescribeInstanceSqlHaStatesRequestSchema: Schema<ActionDescribeInstanceSqlHaStatesRequest> =
  s.object<ActionDescribeInstanceSqlHaStatesRequest>(
    {
      action: s.defaulted(s.literal("DescribeInstanceSqlHaStates"), "DescribeInstanceSqlHaStates"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceIds: "InstanceIds",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        filters: "Filters",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
