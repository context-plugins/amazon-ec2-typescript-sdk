import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupSchema, type Group } from "./group.js";

export type LoadPermissionRequest = {
  /** The name of the group. */
  group?: Group;
  /** The Amazon Web Services account ID. */
  userId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadPermissionRequestSchema: Schema<LoadPermissionRequest> = s.object<LoadPermissionRequest>(
  {
    group: s.optional(s.lazy(() => groupSchema)),
    userId: s.optional(s.string()),
    _keysMap: {
      group: "Group",
      userId: "UserId",
    },
  },
  { additionalProperties: s.json() },
);
