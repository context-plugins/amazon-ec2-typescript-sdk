import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  verifiedAccessLogCloudWatchLogsDestinationOptionsSchema,
  type VerifiedAccessLogCloudWatchLogsDestinationOptions,
} from "./verified-access-log-cloud-watch-logs-destination-options.js";
import {
  verifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema,
  type VerifiedAccessLogKinesisDataFirehoseDestinationOptions,
} from "./verified-access-log-kinesis-data-firehose-destination-options.js";
import {
  verifiedAccessLogS3DestinationOptionsSchema,
  type VerifiedAccessLogS3DestinationOptions,
} from "./verified-access-log-s3-destination-options.js";

export type VerifiedAccessLogOptions = {
  s3?: VerifiedAccessLogS3DestinationOptions;
  cloudWatchLogs?: VerifiedAccessLogCloudWatchLogsDestinationOptions;
  kinesisDataFirehose?: VerifiedAccessLogKinesisDataFirehoseDestinationOptions;
  /** The logging version. Valid values: ocsf-0.1 | ocsf-1.0.0-rc.2 */
  logVersion?: string;
  /** Indicates whether to include trust data sent by trust providers in the logs. */
  includeTrustContext?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessLogOptionsSchema: Schema<VerifiedAccessLogOptions> =
  s.object<VerifiedAccessLogOptions>(
    {
      s3: s.optional(s.lazy(() => verifiedAccessLogS3DestinationOptionsSchema)),
      cloudWatchLogs: s.optional(s.lazy(() => verifiedAccessLogCloudWatchLogsDestinationOptionsSchema)),
      kinesisDataFirehose: s.optional(
        s.lazy(() => verifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema),
      ),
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
