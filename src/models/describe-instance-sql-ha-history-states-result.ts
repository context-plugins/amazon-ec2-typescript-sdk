import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { registeredInstanceSchema, type RegisteredInstance } from "./registered-instance.js";

export type DescribeInstanceSqlHaHistoryStatesResult = {
  /**
   * Information about the historical SQL Server High Availability states of the SQL Server High
   * Availability instances.
   */
  instances?: RegisteredInstance[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceSqlHaHistoryStatesResultSchema: Schema<DescribeInstanceSqlHaHistoryStatesResult> =
  s.object<DescribeInstanceSqlHaHistoryStatesResult>(
    {
      instances: s.optional(s.array(s.lazy(() => registeredInstanceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instances: "Instances",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
