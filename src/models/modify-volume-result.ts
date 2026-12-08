import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeModificationSchema, type VolumeModification } from "./volume-modification.js";

export type ModifyVolumeResult = {
  volumeModification?: VolumeModification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVolumeResultSchema: Schema<ModifyVolumeResult> = s.object<ModifyVolumeResult>(
  {
    volumeModification: s.optional(s.lazy(() => volumeModificationSchema)),
    _keysMap: {
      volumeModification: "VolumeModification",
    },
  },
  { additionalProperties: s.json() },
);
