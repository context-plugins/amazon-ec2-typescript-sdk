import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupIdentifier = {
  /** The ID of the security group. */
  groupId?: string;
  /** The name of the security group. */
  groupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupIdentifierSchema: Schema<GroupIdentifier> = s.object<GroupIdentifier>(
  {
    groupId: s.optional(s.string()),
    groupName: s.optional(s.string()),
    _keysMap: {
      groupId: "GroupId",
      groupName: "GroupName",
    },
  },
  { additionalProperties: s.json() },
);
