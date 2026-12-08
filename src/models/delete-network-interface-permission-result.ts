import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteNetworkInterfacePermissionResult = {
  /** Is true if the request succeeds and an error otherwise. */
  return?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNetworkInterfacePermissionResultSchema: Schema<DeleteNetworkInterfacePermissionResult> =
  s.object<DeleteNetworkInterfacePermissionResult>(
    {
      return: s.optional(s.boolean()),
      _keysMap: {
        return: "Return",
      },
    },
    { additionalProperties: s.json() },
  );
