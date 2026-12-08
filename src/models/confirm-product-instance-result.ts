import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfirmProductInstanceResult = {
  /**
   * The return value of the request. Returns true if the specified product code is owned by the
   * requester and associated with the specified instance.
   */
  return?: boolean;
  /**
   * The Amazon Web Services account ID of the instance owner. This is only present if the product
   * code is attached to the instance.
   */
  ownerId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const confirmProductInstanceResultSchema: Schema<ConfirmProductInstanceResult> =
  s.object<ConfirmProductInstanceResult>(
    {
      return: s.optional(s.boolean()),
      ownerId: s.optional(s.string()),
      _keysMap: {
        return: "Return",
        ownerId: "OwnerId",
      },
    },
    { additionalProperties: s.json() },
  );
