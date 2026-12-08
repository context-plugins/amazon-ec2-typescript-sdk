import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StorageLocation = {
  /** The name of the S3 bucket. */
  bucket?: string;
  /** The key. */
  key?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageLocationSchema: Schema<StorageLocation> = s.object<StorageLocation>(
  {
    bucket: s.optional(s.string()),
    key: s.optional(s.string()),
    _keysMap: {
      bucket: "Bucket",
      key: "Key",
    },
  },
  { additionalProperties: s.json() },
);
