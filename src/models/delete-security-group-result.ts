import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSecurityGroupResult = {
  /** Returns true if the request succeeds; otherwise, returns an error. */
  return?: boolean;
  /** The ID of the deleted security group. */
  groupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSecurityGroupResultSchema: Schema<DeleteSecurityGroupResult> =
  s.object<DeleteSecurityGroupResult>(
    {
      return: s.optional(s.boolean()),
      groupId: s.optional(s.string()),
      _keysMap: {
        return: "Return",
        groupId: "GroupId",
      },
    },
    { additionalProperties: s.json() },
  );
