import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The member type (for example, static). */
export const MemberType = {
  Static: "static",
  Igmp: "igmp",
} as const;
export type MemberType = (typeof MemberType)[keyof typeof MemberType] | (string & {});

export const memberTypeSchema: EnumSchema<MemberType> = s.enumOf<MemberType>(MemberType);
