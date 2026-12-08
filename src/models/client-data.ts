import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientData = {
  /** A user-defined comment about the disk upload. */
  comment?: string;
  /** The time that the disk upload ends. */
  uploadEnd?: Date;
  /** The size of the uploaded disk image, in GiB. */
  uploadSize?: number;
  /** The time that the disk upload starts. */
  uploadStart?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientDataSchema: Schema<ClientData> = s.object<ClientData>(
  {
    comment: s.optional(s.string()),
    uploadEnd: s.optional(s.dateTime()),
    uploadSize: s.optional(s.float64()),
    uploadStart: s.optional(s.dateTime()),
    _keysMap: {
      comment: "Comment",
      uploadEnd: "UploadEnd",
      uploadSize: "UploadSize",
      uploadStart: "UploadStart",
    },
  },
  { additionalProperties: s.json() },
);
