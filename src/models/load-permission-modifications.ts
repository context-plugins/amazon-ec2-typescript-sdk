import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loadPermissionRequestSchema, type LoadPermissionRequest } from "./load-permission-request.js";

export type LoadPermissionModifications = {
  /** The load permissions to add. */
  add?: LoadPermissionRequest[];
  /** The load permissions to remove. */
  remove?: LoadPermissionRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadPermissionModificationsSchema: Schema<LoadPermissionModifications> =
  s.object<LoadPermissionModifications>(
    {
      add: s.optional(s.array(s.lazy(() => loadPermissionRequestSchema))),
      remove: s.optional(s.array(s.lazy(() => loadPermissionRequestSchema))),
      _keysMap: {
        add: "Add",
        remove: "Remove",
      },
    },
    { additionalProperties: s.json() },
  );
