import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdFormat = {
  /**
   * The date in UTC at which you are permanently switched over to using longer IDs. If a deadline
   * is not yet available for this resource type, this field is not returned.
   */
  deadline?: Date;
  /** The type of resource. */
  resource?: string;
  /** Indicates whether longer IDs (17-character IDs) are enabled for the resource. */
  useLongIds?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idFormatSchema: Schema<IdFormat> = s.object<IdFormat>(
  {
    deadline: s.optional(s.dateTime()),
    resource: s.optional(s.string()),
    useLongIds: s.optional(s.boolean()),
    _keysMap: {
      deadline: "Deadline",
      resource: "Resource",
      useLongIds: "UseLongIds",
    },
  },
  { additionalProperties: s.json() },
);
