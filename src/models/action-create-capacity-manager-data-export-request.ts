import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  outputFormatVariantIfszadSchema,
  type OutputFormatVariantIfszad,
} from "./output-format-variant-ifszad.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateCapacityManagerDataExportRequest = {
  /** @default "CreateCapacityManagerDataExport" */
  action?: "CreateCapacityManagerDataExport";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The name of the S3 bucket where the capacity data export files will be delivered. The bucket
   * must exist and you must have write permissions to it.
   */
  s3BucketName: string;
  /**
   * The S3 key prefix for the exported data files. This allows you to organize exports in a
   * specific folder structure within your bucket. If not specified, files are placed at the bucket
   * root.
   */
  s3BucketPrefix?: string;
  /** The frequency at which data exports are generated. @default "hourly" */
  schedule?: "hourly";
  /**
   * The file format for the exported data. Parquet format is recommended for large datasets and
   * better compression.
   */
  outputFormat: OutputFormatVariantIfszad;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensure Idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The tags to apply to the data export configuration. You can tag the export for organization and
   * cost tracking purposes.
   */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateCapacityManagerDataExportRequestSchema: Schema<ActionCreateCapacityManagerDataExportRequest> =
  s.object<ActionCreateCapacityManagerDataExportRequest>(
    {
      action: s.defaulted(s.literal("CreateCapacityManagerDataExport"), "CreateCapacityManagerDataExport"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      s3BucketName: s.string(),
      s3BucketPrefix: s.optional(s.string()),
      schedule: s.defaulted(s.literal("hourly"), "hourly"),
      outputFormat: outputFormatVariantIfszadSchema,
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        s3BucketName: "S3BucketName",
        s3BucketPrefix: "S3BucketPrefix",
        schedule: "Schedule",
        outputFormat: "OutputFormat",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
