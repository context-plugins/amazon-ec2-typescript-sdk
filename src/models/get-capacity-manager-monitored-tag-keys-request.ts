import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCapacityManagerMonitoredTagKeysRequest = {
  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results,
   * make another call with the returned NextToken value. If not specified, up to 1000 results are
   * returned.
   */
  maxResults?: number;
  /**
   * The token for the next page of results. Use the value returned from a previous call to retrieve
   * additional results.
   */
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

export const getCapacityManagerMonitoredTagKeysRequestSchema: Schema<GetCapacityManagerMonitoredTagKeysRequest> =
  s.object<GetCapacityManagerMonitoredTagKeysRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
