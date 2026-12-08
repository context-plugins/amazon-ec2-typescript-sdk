import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowLogSchema, type FlowLog } from "./flow-log.js";

export type DescribeFlowLogsResult = {
  /** Information about the flow logs. */
  flowLogs?: FlowLog[];
  /**
   * The token to request the next page of items. This value is null when there are no more items to
   * return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFlowLogsResultSchema: Schema<DescribeFlowLogsResult> = s.object<DescribeFlowLogsResult>(
  {
    flowLogs: s.optional(s.array(s.lazy(() => flowLogSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      flowLogs: "FlowLogs",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
