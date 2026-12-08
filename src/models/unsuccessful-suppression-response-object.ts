import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnsuccessfulSuppressionResponseObject = {
  /** The ID of the instance. */
  instanceId?: string;
  /** The date and time when suppression was attempted. */
  suppressAt?: Date;
  /** The date and time when health checks would have resumed. */
  resumeAt?: Date;
  /** The reason the suppression failed. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unsuccessfulSuppressionResponseObjectSchema: Schema<UnsuccessfulSuppressionResponseObject> =
  s.object<UnsuccessfulSuppressionResponseObject>(
    {
      instanceId: s.optional(s.string()),
      suppressAt: s.optional(s.dateTime()),
      resumeAt: s.optional(s.dateTime()),
      reason: s.optional(s.string()),
      _keysMap: {
        instanceId: "InstanceId",
        suppressAt: "SuppressAt",
        resumeAt: "ResumeAt",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );
