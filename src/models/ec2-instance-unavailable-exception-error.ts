import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2InstanceUnavailableExceptionError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2InstanceUnavailableExceptionErrorSchema: Schema<Ec2InstanceUnavailableExceptionError> =
  s.object<Ec2InstanceUnavailableExceptionError>(
    {
      message: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
