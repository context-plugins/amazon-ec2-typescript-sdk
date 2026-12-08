import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerFormatSchema, type ContainerFormat } from "./container-format.js";
import {
  diskImageFormatAmazonElasticComputeCloudOperationsApiSchema,
  type DiskImageFormatAmazonElasticComputeCloudOperationsApi,
} from "./disk-image-format-amazon-elastic-compute-cloud-operations-api.js";

export type ExportToS3Task = {
  /**
   * The container format used to combine disk images with metadata (such as OVF). If absent, only
   * the disk image is exported.
   */
  containerFormat?: ContainerFormat;
  /** The format for the exported image. */
  diskImageFormat?: DiskImageFormatAmazonElasticComputeCloudOperationsApi;
  /**
   * The Amazon S3 bucket for the destination image. The destination bucket must exist and have an
   * access control list (ACL) attached that specifies the Region-specific canonical account ID for
   * the Grantee. For more information about the ACL to your S3 bucket, see Prerequisites in the VM
   * Import/Export User Guide.
   */
  s3Bucket?: string;
  /** The encryption key for your S3 bucket. */
  s3Key?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportToS3TaskSchema: Schema<ExportToS3Task> = s.object<ExportToS3Task>(
  {
    containerFormat: s.optional(s.lazy(() => containerFormatSchema)),
    diskImageFormat: s.optional(s.lazy(() => diskImageFormatAmazonElasticComputeCloudOperationsApiSchema)),
    s3Bucket: s.optional(s.string()),
    s3Key: s.optional(s.string()),
    _keysMap: {
      containerFormat: "ContainerFormat",
      diskImageFormat: "DiskImageFormat",
      s3Bucket: "S3Bucket",
      s3Key: "S3Key",
    },
  },
  { additionalProperties: s.json() },
);
