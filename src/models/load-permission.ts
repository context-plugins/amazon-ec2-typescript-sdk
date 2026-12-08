import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupSchema, type Group } from "./group.js";

export type LoadPermission = {
  /** The Amazon Web Services account ID. */
  userId?: string;
  /** The name of the group. */
  group?: Group;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadPermissionSchema: Schema<LoadPermission> = s.object<LoadPermission>(
  {
    userId: s.optional(s.string()),
    group: s.optional(s.lazy(() => groupSchema)),
    _keysMap: {
      userId: "UserId",
      group: "Group",
    },
  },
  { additionalProperties: s.json() },
);
