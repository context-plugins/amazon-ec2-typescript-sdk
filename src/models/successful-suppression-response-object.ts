import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SuccessfulSuppressionResponseObject = {
  /** The ID of the instance. */
  instanceId?: string;
  /** The date and time when suppression started. */
  suppressAt?: Date;
  /** The date and time when suppression ends and health checks resume. */
  resumeAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const successfulSuppressionResponseObjectSchema: Schema<SuccessfulSuppressionResponseObject> =
  s.object<SuccessfulSuppressionResponseObject>(
    {
      instanceId: s.optional(s.string()),
      suppressAt: s.optional(s.dateTime()),
      resumeAt: s.optional(s.dateTime()),
      _keysMap: {
        instanceId: "InstanceId",
        suppressAt: "SuppressAt",
        resumeAt: "ResumeAt",
      },
    },
    { additionalProperties: s.json() },
  );
