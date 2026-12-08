import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserData = {
  /**
   * The user data. If you are using an Amazon Web Services SDK or command line tool,
   * Base64-encoding is performed for you, and you can load the text from a file. Otherwise, you
   * must provide Base64-encoded text.
   */
  data?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userDataSchema: Schema<UserData> = s.object<UserData>(
  {
    data: s.optional(s.string()),
    _keysMap: {
      data: "Data",
    },
  },
  { additionalProperties: s.json() },
);
