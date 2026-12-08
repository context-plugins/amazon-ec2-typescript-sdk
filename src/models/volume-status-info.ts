import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVolumeStatusInfoSchema, type StatusVolumeStatusInfo } from "./status-volume-status-info.js";
import { volumeStatusDetailsSchema, type VolumeStatusDetails } from "./volume-status-details.js";

export type VolumeStatusInfo = {
  /** The details of the volume status. */
  details?: VolumeStatusDetails[];
  /** The status of the volume. */
  status?: StatusVolumeStatusInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeStatusInfoSchema: Schema<VolumeStatusInfo> = s.object<VolumeStatusInfo>(
  {
    details: s.optional(s.array(s.lazy(() => volumeStatusDetailsSchema))),
    status: s.optional(s.lazy(() => statusVolumeStatusInfoSchema)),
    _keysMap: {
      details: "Details",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
