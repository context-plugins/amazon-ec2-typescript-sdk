import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeSchema, type Volume } from "./volume.js";

export type CopyVolumesResult = {
  /** Information about the volume copy. */
  volumes?: Volume[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copyVolumesResultSchema: Schema<CopyVolumesResult> = s.object<CopyVolumesResult>(
  {
    volumes: s.optional(s.array(s.lazy(() => volumeSchema))),
    _keysMap: {
      volumes: "Volumes",
    },
  },
  { additionalProperties: s.json() },
);
