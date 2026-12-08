import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatSchema, type Format } from "./format.js";

export type DiskImageDetail = {
  /** The disk image format. */
  format: Format;
  /** The size of the disk image, in GiB. */
  bytes: number;
  /**
   * A presigned URL for the import manifest stored in Amazon S3 and presented here as an Amazon S3
   * presigned URL. For information about creating a presigned URL for an Amazon S3 object, read the
   * "Query String Request Authentication Alternative" section of the Authenticating REST Requests
   * topic in the Amazon Simple Storage Service Developer Guide. For information about the import
   * manifest referenced by this API action, see VM Import Manifest.
   */
  importManifestUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diskImageDetailSchema: Schema<DiskImageDetail> = s.object<DiskImageDetail>(
  {
    format: formatSchema,
    bytes: s.int(),
    importManifestUrl: s.string(),
    _keysMap: {
      format: "Format",
      bytes: "Bytes",
      importManifestUrl: "ImportManifestUrl",
    },
  },
  { additionalProperties: s.json() },
);
