import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataQuerySchema, type DataQuery } from "./data-query.js";

export type ActionGetAwsNetworkPerformanceDataRequest = {
  /** @default "GetAwsNetworkPerformanceData" */
  action?: "GetAwsNetworkPerformanceData";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** A list of network performance data queries. */
  dataQueries?: DataQuery[];
  /**
   * The starting time for the performance data request. The starting time must be formatted as
   * yyyy-mm-ddThh:mm:ss. For example, 2022-06-10T12:00:00.000Z.
   */
  startTime?: Date;
  /**
   * The ending time for the performance data request. The end time must be formatted as
   * yyyy-mm-ddThh:mm:ss. For example, 2022-06-12T12:00:00.000Z.
   */
  endTime?: Date;
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetAwsNetworkPerformanceDataRequestSchema: Schema<ActionGetAwsNetworkPerformanceDataRequest> =
  s.object<ActionGetAwsNetworkPerformanceDataRequest>(
    {
      action: s.defaulted(s.literal("GetAwsNetworkPerformanceData"), "GetAwsNetworkPerformanceData"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dataQueries: s.optional(s.array(s.lazy(() => dataQuerySchema))),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dataQueries: "DataQueries",
        startTime: "StartTime",
        endTime: "EndTime",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
