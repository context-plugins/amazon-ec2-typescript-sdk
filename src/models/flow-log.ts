import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationOptionsResponseSchema,
  type DestinationOptionsResponse,
} from "./destination-options-response.js";
import {
  logDestinationTypeFlowLogSchema,
  type LogDestinationTypeFlowLog,
} from "./log-destination-type-flow-log.js";
import {
  tagFieldSpecificationResponseSchema,
  type TagFieldSpecificationResponse,
} from "./tag-field-specification-response.js";
import { tagSchema, type Tag } from "./tag.js";
import { trafficTypeFlowLogSchema, type TrafficTypeFlowLog } from "./traffic-type-flow-log.js";

export type FlowLog = {
  /** The date and time the flow log was created. */
  creationTime?: Date;
  /**
   * Information about the error that occurred. Rate limited indicates that CloudWatch Logs
   * throttling has been applied for one or more network interfaces, or that you've reached the
   * limit on the number of log groups that you can create. Access error indicates that the IAM role
   * associated with the flow log does not have sufficient permissions to publish to CloudWatch
   * Logs. Unknown error indicates an internal error.
   */
  deliverLogsErrorMessage?: string;
  /** The ARN of the IAM role allows the service to publish logs to CloudWatch Logs. */
  deliverLogsPermissionArn?: string;
  /** The ARN of the IAM role that allows the service to publish flow logs across accounts. */
  deliverCrossAccountRole?: string;
  /** The status of the logs delivery (SUCCESS | FAILED). */
  deliverLogsStatus?: string;
  /** The ID of the flow log. */
  flowLogId?: string;
  /** The status of the flow log (ACTIVE). */
  flowLogStatus?: string;
  /** The name of the flow log group. */
  logGroupName?: string;
  /** The ID of the resource being monitored. */
  resourceId?: string;
  /** The type of traffic captured for the flow log. */
  trafficType?: TrafficTypeFlowLog;
  /** The type of destination for the flow log data. */
  logDestinationType?: LogDestinationTypeFlowLog;
  /** The Amazon Resource Name (ARN) of the destination for the flow log data. */
  logDestination?: string;
  /** The format of the flow log record. */
  logFormat?: string;
  /** The tags for the flow log. */
  tags?: Tag[];
  /**
   * The maximum interval of time, in seconds, during which a flow of packets is captured and
   * aggregated into a flow log record. When a network interface is attached to a Nitro-based
   * instance, the aggregation interval is always 60 seconds (1 minute) or less, regardless of the
   * specified value. Valid Values: 60 | 600
   */
  maxAggregationInterval?: number;
  destinationOptions?: DestinationOptionsResponse;
  /**
   * The tag configuration associated with the Flow Logs Amazon EC2 Tags feature fields in your
   * custom log format.
   */
  tagFieldSpecifications?: TagFieldSpecificationResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowLogSchema: Schema<FlowLog> = s.object<FlowLog>(
  {
    creationTime: s.optional(s.dateTime()),
    deliverLogsErrorMessage: s.optional(s.string()),
    deliverLogsPermissionArn: s.optional(s.string()),
    deliverCrossAccountRole: s.optional(s.string()),
    deliverLogsStatus: s.optional(s.string()),
    flowLogId: s.optional(s.string()),
    flowLogStatus: s.optional(s.string()),
    logGroupName: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    trafficType: s.optional(s.lazy(() => trafficTypeFlowLogSchema)),
    logDestinationType: s.optional(s.lazy(() => logDestinationTypeFlowLogSchema)),
    logDestination: s.optional(s.string()),
    logFormat: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    maxAggregationInterval: s.optional(s.int()),
    destinationOptions: s.optional(s.lazy(() => destinationOptionsResponseSchema)),
    tagFieldSpecifications: s.optional(s.array(s.lazy(() => tagFieldSpecificationResponseSchema))),
    _keysMap: {
      creationTime: "CreationTime",
      deliverLogsErrorMessage: "DeliverLogsErrorMessage",
      deliverLogsPermissionArn: "DeliverLogsPermissionArn",
      deliverCrossAccountRole: "DeliverCrossAccountRole",
      deliverLogsStatus: "DeliverLogsStatus",
      flowLogId: "FlowLogId",
      flowLogStatus: "FlowLogStatus",
      logGroupName: "LogGroupName",
      resourceId: "ResourceId",
      trafficType: "TrafficType",
      logDestinationType: "LogDestinationType",
      logDestination: "LogDestination",
      logFormat: "LogFormat",
      tags: "Tags",
      maxAggregationInterval: "MaxAggregationInterval",
      destinationOptions: "DestinationOptions",
      tagFieldSpecifications: "TagFieldSpecifications",
    },
  },
  { additionalProperties: s.json() },
);
