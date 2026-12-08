import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifySpotFleetRequestResponse = {
  /**
   * If the request succeeds, the response returns true. If the request fails, no response is
   * returned, and instead an error message is returned.
   */
  return?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifySpotFleetRequestResponseSchema: Schema<ModifySpotFleetRequestResponse> =
  s.object<ModifySpotFleetRequestResponse>(
    {
      return: s.optional(s.boolean()),
      _keysMap: {
        return: "Return",
      },
    },
    { additionalProperties: s.json() },
  );
