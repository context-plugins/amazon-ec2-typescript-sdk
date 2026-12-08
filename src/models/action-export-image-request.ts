import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskImageFormatSchema, type DiskImageFormat } from "./disk-image-format.js";
import {
  exportTaskS3LocationRequestSchema,
  type ExportTaskS3LocationRequest,
} from "./export-task-s3-location-request.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionExportImageRequest = {
  /** @default "ExportImage" */
  action?: "ExportImage";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** Token to enable idempotency for export image requests. */
  clientToken?: string;
  /** A description of the image being exported. The maximum length is 255 characters. */
  description?: string;
  /** The disk image format. */
  diskImageFormat: DiskImageFormat;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the image. */
  imageId: string;
  s3ExportLocation: ExportTaskS3LocationRequest;
  /**
   * The name of the role that grants VM Import/Export permission to export images to your Amazon S3
   * bucket. If this parameter is not specified, the default role is named 'vmimport'.
   */
  roleName?: string;
  /** The tags to apply to the export image task during creation. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionExportImageRequestSchema: Schema<ActionExportImageRequest> =
  s.object<ActionExportImageRequest>(
    {
      action: s.defaulted(s.literal("ExportImage"), "ExportImage"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientToken: s.optional(s.string()),
      description: s.optional(s.string()),
      diskImageFormat: diskImageFormatSchema,
      dryRun: s.optional(s.boolean()),
      imageId: s.string(),
      s3ExportLocation: exportTaskS3LocationRequestSchema,
      roleName: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientToken: "ClientToken",
        description: "Description",
        diskImageFormat: "DiskImageFormat",
        dryRun: "DryRun",
        imageId: "ImageId",
        s3ExportLocation: "S3ExportLocation",
        roleName: "RoleName",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
