import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SpotInstanceStatus = {
  /**
   * The status code. For a list of status codes, see Spot request status codes in the Amazon EC2
   * User Guide.
   */
  code?: string;
  /** The description for the status code. */
  message?: string;
  /**
   * The date and time of the most recent status update, in UTC format (for example,
   * YYYY-MM-DDTHH:MM:SSZ).
   */
  updateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotInstanceStatusSchema: Schema<SpotInstanceStatus> = s.object<SpotInstanceStatus>(
  {
    code: s.optional(s.string()),
    message: s.optional(s.string()),
    updateTime: s.optional(s.dateTime()),
    _keysMap: {
      code: "Code",
      message: "Message",
      updateTime: "UpdateTime",
    },
  },
  { additionalProperties: s.json() },
);
