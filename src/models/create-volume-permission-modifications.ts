import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createVolumePermissionSchema, type CreateVolumePermission } from "./create-volume-permission.js";

export type CreateVolumePermissionModifications = {
  /** Adds the specified Amazon Web Services account ID or group to the list. */
  add?: CreateVolumePermission[];
  /** Removes the specified Amazon Web Services account ID or group from the list. */
  remove?: CreateVolumePermission[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVolumePermissionModificationsSchema: Schema<CreateVolumePermissionModifications> =
  s.object<CreateVolumePermissionModifications>(
    {
      add: s.optional(s.array(s.lazy(() => createVolumePermissionSchema))),
      remove: s.optional(s.array(s.lazy(() => createVolumePermissionSchema))),
      _keysMap: {
        add: "Add",
        remove: "Remove",
      },
    },
    { additionalProperties: s.json() },
  );
