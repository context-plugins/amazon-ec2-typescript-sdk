import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of permission to grant. */
export const Permission = {
  InstanceAttach: "INSTANCE-ATTACH",
  EipAssociate: "EIP-ASSOCIATE",
} as const;
export type Permission = (typeof Permission)[keyof typeof Permission] | (string & {});

export const permissionSchema: EnumSchema<Permission> = s.enumOf<Permission>(Permission);
