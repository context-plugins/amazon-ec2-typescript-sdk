import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VolumeStatusAttachmentStatus = {
  /** The maximum IOPS supported by the attached instance. */
  ioPerformance?: string;
  /** The ID of the attached instance. */
  instanceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeStatusAttachmentStatusSchema: Schema<VolumeStatusAttachmentStatus> =
  s.object<VolumeStatusAttachmentStatus>(
    {
      ioPerformance: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      _keysMap: {
        ioPerformance: "IoPerformance",
        instanceId: "InstanceId",
      },
    },
    { additionalProperties: s.json() },
  );
