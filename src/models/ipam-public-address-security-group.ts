import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpamPublicAddressSecurityGroup = {
  /** The security group's name. */
  groupName?: string;
  /** The security group's ID. */
  groupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPublicAddressSecurityGroupSchema: Schema<IpamPublicAddressSecurityGroup> =
  s.object<IpamPublicAddressSecurityGroup>(
    {
      groupName: s.optional(s.string()),
      groupId: s.optional(s.string()),
      _keysMap: {
        groupName: "GroupName",
        groupId: "GroupId",
      },
    },
    { additionalProperties: s.json() },
  );
