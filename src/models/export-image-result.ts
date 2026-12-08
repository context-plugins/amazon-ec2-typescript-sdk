import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  diskImageFormatExportImageResultSchema,
  type DiskImageFormatExportImageResult,
} from "./disk-image-format-export-image-result.js";
import { exportTaskS3LocationSchema, type ExportTaskS3Location } from "./export-task-s3-location.js";
import { tagSchema, type Tag } from "./tag.js";

export type ExportImageResult = {
  /** A description of the image being exported. */
  description?: string;
  /** The disk image format for the exported image. */
  diskImageFormat?: DiskImageFormatExportImageResult;
  /** The ID of the export image task. */
  exportImageTaskId?: string;
  /** The ID of the image. */
  imageId?: string;
  /**
   * The name of the role that grants VM Import/Export permission to export images to your Amazon S3
   * bucket.
   */
  roleName?: string;
  /** The percent complete of the export image task. */
  progress?: string;
  s3ExportLocation?: ExportTaskS3Location;
  /**
   * The status of the export image task. The possible values are active, completed, deleting, and
   * deleted.
   */
  status?: string;
  /** The status message for the export image task. */
  statusMessage?: string;
  /** Any tags assigned to the export image task. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportImageResultSchema: Schema<ExportImageResult> = s.object<ExportImageResult>(
  {
    description: s.optional(s.string()),
    diskImageFormat: s.optional(s.lazy(() => diskImageFormatExportImageResultSchema)),
    exportImageTaskId: s.optional(s.string()),
    imageId: s.optional(s.string()),
    roleName: s.optional(s.string()),
    progress: s.optional(s.string()),
    s3ExportLocation: s.optional(s.lazy(() => exportTaskS3LocationSchema)),
    status: s.optional(s.string()),
    statusMessage: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      description: "Description",
      diskImageFormat: "DiskImageFormat",
      exportImageTaskId: "ExportImageTaskId",
      imageId: "ImageId",
      roleName: "RoleName",
      progress: "Progress",
      s3ExportLocation: "S3ExportLocation",
      status: "Status",
      statusMessage: "StatusMessage",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
