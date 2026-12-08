import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3StorageSchema, type S3Storage } from "./s3-storage.js";

export type Storage = {
  s3?: S3Storage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageSchema: Schema<Storage> = s.object<Storage>(
  {
    s3: s.optional(s.lazy(() => s3StorageSchema)),
    _keysMap: {
      s3: "S3",
    },
  },
  { additionalProperties: s.json() },
);
