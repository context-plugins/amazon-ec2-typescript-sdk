import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatSchema, type Format } from "./format.js";

export type DiskImageDescription = {
  /** The checksum computed for the disk image. */
  checksum?: string;
  /** The disk image format. */
  format?: Format;
  /**
   * A presigned URL for the import manifest stored in Amazon S3. For information about creating a
   * presigned URL for an Amazon S3 object, read the "Query String Request Authentication
   * Alternative" section of the Authenticating REST Requests topic in the Amazon Simple Storage
   * Service Developer Guide. For information about the import manifest referenced by this API
   * action, see VM Import Manifest.
   */
  importManifestUrl?: string;
  /** The size of the disk image, in GiB. */
  size?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diskImageDescriptionSchema: Schema<DiskImageDescription> = s.object<DiskImageDescription>(
  {
    checksum: s.optional(s.string()),
    format: s.optional(s.lazy(() => formatSchema)),
    importManifestUrl: s.optional(s.string()),
    size: s.optional(s.int()),
    _keysMap: {
      checksum: "Checksum",
      format: "Format",
      importManifestUrl: "ImportManifestUrl",
      size: "Size",
    },
  },
  { additionalProperties: s.json() },
);
