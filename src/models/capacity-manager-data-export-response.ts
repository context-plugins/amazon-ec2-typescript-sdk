import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { latestDeliveryStatusSchema, type LatestDeliveryStatus } from "./latest-delivery-status.js";
import { outputFormatSchema, type OutputFormat } from "./output-format.js";
import { scheduleSchema, type Schedule } from "./schedule.js";
import { tagSchema, type Tag } from "./tag.js";

export type CapacityManagerDataExportResponse = {
  /** The unique identifier for the data export configuration. */
  capacityManagerDataExportId?: string;
  /** The name of the S3 bucket where export files are delivered. */
  s3BucketName?: string;
  /** The S3 key prefix used for organizing export files within the bucket. */
  s3BucketPrefix?: string;
  /** The frequency at which data exports are generated. */
  schedule?: Schedule;
  /** The file format of the exported data. */
  outputFormat?: OutputFormat;
  /** The timestamp when the data export configuration was created. */
  createTime?: Date;
  /** The status of the most recent export delivery. */
  latestDeliveryStatus?: LatestDeliveryStatus;
  /**
   * A message describing the status of the most recent export delivery, including any error details
   * if the delivery failed.
   */
  latestDeliveryStatusMessage?: string;
  /** The S3 URI of the most recently delivered export file. */
  latestDeliveryS3LocationUri?: string;
  /** The timestamp when the most recent export was delivered to S3. */
  latestDeliveryTime?: Date;
  /** The tags associated with the data export configuration. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityManagerDataExportResponseSchema: Schema<CapacityManagerDataExportResponse> =
  s.object<CapacityManagerDataExportResponse>(
    {
      capacityManagerDataExportId: s.optional(s.string()),
      s3BucketName: s.optional(s.string()),
      s3BucketPrefix: s.optional(s.string()),
      schedule: s.optional(s.lazy(() => scheduleSchema)),
      outputFormat: s.optional(s.lazy(() => outputFormatSchema)),
      createTime: s.optional(s.dateTime()),
      latestDeliveryStatus: s.optional(s.lazy(() => latestDeliveryStatusSchema)),
      latestDeliveryStatusMessage: s.optional(s.string()),
      latestDeliveryS3LocationUri: s.optional(s.string()),
      latestDeliveryTime: s.optional(s.dateTime()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        capacityManagerDataExportId: "CapacityManagerDataExportId",
        s3BucketName: "S3BucketName",
        s3BucketPrefix: "S3BucketPrefix",
        schedule: "Schedule",
        outputFormat: "OutputFormat",
        createTime: "CreateTime",
        latestDeliveryStatus: "LatestDeliveryStatus",
        latestDeliveryStatusMessage: "LatestDeliveryStatusMessage",
        latestDeliveryS3LocationUri: "LatestDeliveryS3LocationUri",
        latestDeliveryTime: "LatestDeliveryTime",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
