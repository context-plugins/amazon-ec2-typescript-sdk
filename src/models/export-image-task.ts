import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportTaskS3LocationSchema, type ExportTaskS3Location } from "./export-task-s3-location.js";
import { tagSchema, type Tag } from "./tag.js";

export type ExportImageTask = {
  /** A description of the image being exported. */
  description?: string;
  /** The ID of the export image task. */
  exportImageTaskId?: string;
  /** The ID of the image. */
  imageId?: string;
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

export const exportImageTaskSchema: Schema<ExportImageTask> = s.object<ExportImageTask>(
  {
    description: s.optional(s.string()),
    exportImageTaskId: s.optional(s.string()),
    imageId: s.optional(s.string()),
    progress: s.optional(s.string()),
    s3ExportLocation: s.optional(s.lazy(() => exportTaskS3LocationSchema)),
    status: s.optional(s.string()),
    statusMessage: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      description: "Description",
      exportImageTaskId: "ExportImageTaskId",
      imageId: "ImageId",
      progress: "Progress",
      s3ExportLocation: "S3ExportLocation",
      status: "Status",
      statusMessage: "StatusMessage",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
