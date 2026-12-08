import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of destination for the flow log data. Default: cloud-watch-logs */
export const LogDestinationType = {
  CloudWatchLogs: "cloud-watch-logs",
  S3: "s3",
  KinesisDataFirehose: "kinesis-data-firehose",
} as const;
export type LogDestinationType = (typeof LogDestinationType)[keyof typeof LogDestinationType] | (string & {});

export const logDestinationTypeSchema: EnumSchema<LogDestinationType> =
  s.enumOf<LogDestinationType>(LogDestinationType);
