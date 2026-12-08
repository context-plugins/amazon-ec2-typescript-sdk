import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SpotInstanceStateFault = {
  /** The reason code for the Spot Instance state change. */
  code?: string;
  /** The message for the Spot Instance state change. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotInstanceStateFaultSchema: Schema<SpotInstanceStateFault> = s.object<SpotInstanceStateFault>(
  {
    code: s.optional(s.string()),
    message: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
