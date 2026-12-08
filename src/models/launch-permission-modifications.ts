import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { launchPermissionSchema, type LaunchPermission } from "./launch-permission.js";

export type LaunchPermissionModifications = {
  /**
   * The Amazon Web Services account ID, organization ARN, or OU ARN to add to the list of launch
   * permissions for the AMI.
   */
  add?: LaunchPermission[];
  /**
   * The Amazon Web Services account ID, organization ARN, or OU ARN to remove from the list of
   * launch permissions for the AMI.
   */
  remove?: LaunchPermission[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchPermissionModificationsSchema: Schema<LaunchPermissionModifications> =
  s.object<LaunchPermissionModifications>(
    {
      add: s.optional(s.array(s.lazy(() => launchPermissionSchema))),
      remove: s.optional(s.array(s.lazy(() => launchPermissionSchema))),
      _keysMap: {
        add: "Add",
        remove: "Remove",
      },
    },
    { additionalProperties: s.json() },
  );
