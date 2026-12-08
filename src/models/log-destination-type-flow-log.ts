import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of destination for the flow log data. */
export const LogDestinationTypeFlowLog = {
  CloudWatchLogs: "cloud-watch-logs",
  S3: "s3",
  KinesisDataFirehose: "kinesis-data-firehose",
} as const;
export type LogDestinationTypeFlowLog =
  | (typeof LogDestinationTypeFlowLog)[keyof typeof LogDestinationTypeFlowLog]
  | (string & {});

export const logDestinationTypeFlowLogSchema: EnumSchema<LogDestinationTypeFlowLog> =
  s.enumOf<LogDestinationTypeFlowLog>(LogDestinationTypeFlowLog);
