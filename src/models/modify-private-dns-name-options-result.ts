import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyPrivateDnsNameOptionsResult = {
  /** Returns true if the request succeeds; otherwise, it returns an error. */
  return?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyPrivateDnsNameOptionsResultSchema: Schema<ModifyPrivateDnsNameOptionsResult> =
  s.object<ModifyPrivateDnsNameOptionsResult>(
    {
      return: s.optional(s.boolean()),
      _keysMap: {
        return: "Return",
      },
    },
    { additionalProperties: s.json() },
  );
