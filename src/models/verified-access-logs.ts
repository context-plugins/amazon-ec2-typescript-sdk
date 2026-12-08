import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  verifiedAccessLogCloudWatchLogsDestinationSchema,
  type VerifiedAccessLogCloudWatchLogsDestination,
} from "./verified-access-log-cloud-watch-logs-destination.js";
import {
  verifiedAccessLogKinesisDataFirehoseDestinationSchema,
  type VerifiedAccessLogKinesisDataFirehoseDestination,
} from "./verified-access-log-kinesis-data-firehose-destination.js";
import {
  verifiedAccessLogS3DestinationSchema,
  type VerifiedAccessLogS3Destination,
} from "./verified-access-log-s3-destination.js";

export type VerifiedAccessLogs = {
  s3?: VerifiedAccessLogS3Destination;
  cloudWatchLogs?: VerifiedAccessLogCloudWatchLogsDestination;
  kinesisDataFirehose?: VerifiedAccessLogKinesisDataFirehoseDestination;
  /** The log version. */
  logVersion?: string;
  /** Indicates whether trust data is included in the logs. */
  includeTrustContext?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessLogsSchema: Schema<VerifiedAccessLogs> = s.object<VerifiedAccessLogs>(
  {
    s3: s.optional(s.lazy(() => verifiedAccessLogS3DestinationSchema)),
    cloudWatchLogs: s.optional(s.lazy(() => verifiedAccessLogCloudWatchLogsDestinationSchema)),
    kinesisDataFirehose: s.optional(s.lazy(() => verifiedAccessLogKinesisDataFirehoseDestinationSchema)),
    logVersion: s.optional(s.string()),
    includeTrustContext: s.optional(s.boolean()),
    _keysMap: {
      s3: "S3",
      cloudWatchLogs: "CloudWatchLogs",
      kinesisDataFirehose: "KinesisDataFirehose",
      logVersion: "LogVersion",
      includeTrustContext: "IncludeTrustContext",
    },
  },
  { additionalProperties: s.json() },
);
