import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationOptionsRequestSchema,
  type DestinationOptionsRequest,
} from "./destination-options-request.js";
import { logDestinationTypeSchema, type LogDestinationType } from "./log-destination-type.js";
import {
  resourceTypeAmazonElasticComputeCloudFlowLogApiSchema,
  type ResourceTypeAmazonElasticComputeCloudFlowLogApi,
} from "./resource-type-amazon-elastic-compute-cloud-flow-log-api.js";
import {
  tagFieldSpecificationRequestSchema,
  type TagFieldSpecificationRequest,
} from "./tag-field-specification-request.js";
import {
  tagSpecificationAmazonElasticComputeCloudFlowLogApiSchema,
  type TagSpecificationAmazonElasticComputeCloudFlowLogApi,
} from "./tag-specification-amazon-elastic-compute-cloud-flow-log-api.js";
import { trafficTypeSchema, type TrafficType } from "./traffic-type.js";

export type ActionCreateFlowLogsRequest = {
  /** @default "CreateFlowLogs" */
  action?: "CreateFlowLogs";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see How to ensure idempotency.
   */
  clientToken?: string;
  /**
   * The ARN of the IAM role that allows Amazon EC2 to publish flow logs to the log destination.
   * This parameter is required if the destination type is cloud-watch-logs, or if the destination
   * type is kinesis-data-firehose and the delivery stream and the resources to monitor are in
   * different accounts.
   */
  deliverLogsPermissionArn?: string;
  /** The ARN of the IAM role that allows Amazon EC2 to publish flow logs across accounts. */
  deliverCrossAccountRole?: string;
  /**
   * The name of a new or existing CloudWatch Logs log group where Amazon EC2 publishes your flow
   * logs. This parameter is valid only if the destination type is cloud-watch-logs.
   */
  logGroupName?: string;
  /**
   * The IDs of the resources to monitor. For example, if the resource type is VPC, specify the IDs
   * of the VPCs. Constraints: Maximum of 25 for transit gateway resource types. Maximum of 300 for
   * the other resource types.
   */
  resourceIds: string[];
  /** The type of resource to monitor. */
  resourceType: ResourceTypeAmazonElasticComputeCloudFlowLogApi;
  /**
   * The type of traffic to monitor (accepted traffic, rejected traffic, or all traffic). This
   * parameter is not supported for transit gateway or Cloud WAN resource types. It is required for
   * the other resource types.
   */
  trafficType?: TrafficType;
  /** The type of destination for the flow log data. Default: cloud-watch-logs */
  logDestinationType?: LogDestinationType;
  /**
   * The destination for the flow log data. The meaning of this parameter depends on the destination
   * type. If the destination type is cloud-watch-logs, specify the ARN of a CloudWatch Logs log
   * group. For example: arn:aws:logs:region:account_id:log-group:my_group Alternatively, use the
   * LogGroupName parameter. If the destination type is s3, specify the ARN of an S3 bucket. For
   * example: arn:aws:s3:::my_bucket/my_subfolder/ The subfolder is optional. Note that you can't
   * use AWSLogs as a subfolder name. If the destination type is kinesis-data-firehose, specify the
   * ARN of a Kinesis Data Firehose delivery
   */
  logDestination?: string;
  /**
   * The fields to include in the flow log record. List the fields in the order in which they should
   * appear. If you omit this parameter, the flow log is created using the default format. If you
   * specify this parameter, you must include at least one field. For more information about the
   * available fields, see Flow log records in the Amazon VPC User Guide, Transit Gateway Flow Log
   * records in the Amazon Web Services Transit Gateway Guide, or Cloud WAN Flow Log records in the
   * Amazon Web Services Cloud WAN User Guide. Specify the fields using the ${field-id} format,
   * separated by spaces.
   */
  logFormat?: string;
  /** The tags to apply to the flow logs. */
  tagSpecifications?: TagSpecificationAmazonElasticComputeCloudFlowLogApi[];
  /**
   * The maximum interval of time during which a flow of packets is captured and aggregated into a
   * flow log record. The possible values are 60 seconds (1 minute) or 600 seconds (10 minutes).
   * This parameter must be 60 seconds for transit gateway and Cloud WAN resource types. When a
   * network interface is attached to a Nitro-based instance, the aggregation interval is always 60
   * seconds or less, regardless of the value that you specify. Default: 600
   */
  maxAggregationInterval?: number;
  destinationOptions?: DestinationOptionsRequest;
  /**
   * The tag configuration associated with the Flow Logs Amazon EC2 Tags feature fields in your
   * custom log format.
   */
  tagFieldSpecifications?: TagFieldSpecificationRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateFlowLogsRequestSchema: Schema<ActionCreateFlowLogsRequest> =
  s.object<ActionCreateFlowLogsRequest>(
    {
      action: s.defaulted(s.literal("CreateFlowLogs"), "CreateFlowLogs"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      deliverLogsPermissionArn: s.optional(s.string()),
      deliverCrossAccountRole: s.optional(s.string()),
      logGroupName: s.optional(s.string()),
      resourceIds: s.array(s.string()),
      resourceType: resourceTypeAmazonElasticComputeCloudFlowLogApiSchema,
      trafficType: s.optional(s.lazy(() => trafficTypeSchema)),
      logDestinationType: s.optional(s.lazy(() => logDestinationTypeSchema)),
      logDestination: s.optional(s.string()),
      logFormat: s.optional(s.string()),
      tagSpecifications: s.optional(
        s.array(s.lazy(() => tagSpecificationAmazonElasticComputeCloudFlowLogApiSchema)),
      ),
      maxAggregationInterval: s.optional(s.int()),
      destinationOptions: s.optional(s.lazy(() => destinationOptionsRequestSchema)),
      tagFieldSpecifications: s.optional(s.array(s.lazy(() => tagFieldSpecificationRequestSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        clientToken: "ClientToken",
        deliverLogsPermissionArn: "DeliverLogsPermissionArn",
        deliverCrossAccountRole: "DeliverCrossAccountRole",
        logGroupName: "LogGroupName",
        resourceIds: "ResourceIds",
        resourceType: "ResourceType",
        trafficType: "TrafficType",
        logDestinationType: "LogDestinationType",
        logDestination: "LogDestination",
        logFormat: "LogFormat",
        tagSpecifications: "TagSpecifications",
        maxAggregationInterval: "MaxAggregationInterval",
        destinationOptions: "DestinationOptions",
        tagFieldSpecifications: "TagFieldSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
