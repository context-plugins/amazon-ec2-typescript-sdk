import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of hostname to assign to an instance. */
export const HostnameType = {
  IpName: "ip-name",
  ResourceName: "resource-name",
} as const;
export type HostnameType = (typeof HostnameType)[keyof typeof HostnameType] | (string & {});

export const hostnameTypeSchema: EnumSchema<HostnameType> = s.enumOf<HostnameType>(HostnameType);
