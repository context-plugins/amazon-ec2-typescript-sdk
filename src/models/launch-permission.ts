import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupSchema, type Group } from "./group.js";

export type LaunchPermission = {
  /** The Amazon Resource Name (ARN) of an organization. */
  organizationArn?: string;
  /** The Amazon Resource Name (ARN) of an organizational unit (OU). */
  organizationalUnitArn?: string;
  /**
   * The Amazon Web Services account ID. Constraints: Up to 10 000 account IDs can be specified in a
   * single request.
   */
  userId?: string;
  /** The name of the group. */
  group?: Group;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchPermissionSchema: Schema<LaunchPermission> = s.object<LaunchPermission>(
  {
    organizationArn: s.optional(s.string()),
    organizationalUnitArn: s.optional(s.string()),
    userId: s.optional(s.string()),
    group: s.optional(s.lazy(() => groupSchema)),
    _keysMap: {
      organizationArn: "OrganizationArn",
      organizationalUnitArn: "OrganizationalUnitArn",
      userId: "UserId",
      group: "Group",
    },
  },
  { additionalProperties: s.json() },
);
