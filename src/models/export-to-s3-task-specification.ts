import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerFormatSchema, type ContainerFormat } from "./container-format.js";
import {
  diskImageFormatAmazonElasticComputeCloudOperationsApiSchema,
  type DiskImageFormatAmazonElasticComputeCloudOperationsApi,
} from "./disk-image-format-amazon-elastic-compute-cloud-operations-api.js";

export type ExportToS3TaskSpecification = {
  /** The format for the exported image. */
  diskImageFormat?: DiskImageFormatAmazonElasticComputeCloudOperationsApi;
  /**
   * The container format used to combine disk images with metadata (such as OVF). If absent, only
   * the disk image is exported.
   */
  containerFormat?: ContainerFormat;
  /**
   * The Amazon S3 bucket for the destination image. The destination bucket must exist and have an
   * access control list (ACL) attached that specifies the Region-specific canonical account ID for
   * the Grantee. For more information about the ACL to your S3 bucket, see Prerequisites in the VM
   * Import/Export User Guide.
   */
  s3Bucket?: string;
  /**
   * The image is written to a single object in the Amazon S3 bucket at the S3 key s3prefix +
   * exportTaskId + '.' + diskImageFormat.
   */
  s3Prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportToS3TaskSpecificationSchema: Schema<ExportToS3TaskSpecification> =
  s.object<ExportToS3TaskSpecification>(
    {
      diskImageFormat: s.optional(s.lazy(() => diskImageFormatAmazonElasticComputeCloudOperationsApiSchema)),
      containerFormat: s.optional(s.lazy(() => containerFormatSchema)),
      s3Bucket: s.optional(s.string()),
      s3Prefix: s.optional(s.string()),
      _keysMap: {
        diskImageFormat: "DiskImageFormat",
        containerFormat: "ContainerFormat",
        s3Bucket: "S3Bucket",
        s3Prefix: "S3Prefix",
      },
    },
    { additionalProperties: s.json() },
  );
