import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of hostname to assign to an instance. */
export const HostnameTypeLaunchTemplatePrivateDnsNameOptions = {
  IpName: "ip-name",
  ResourceName: "resource-name",
} as const;
export type HostnameTypeLaunchTemplatePrivateDnsNameOptions =
  | (typeof HostnameTypeLaunchTemplatePrivateDnsNameOptions)[keyof typeof HostnameTypeLaunchTemplatePrivateDnsNameOptions]
  | (string & {});

export const hostnameTypeLaunchTemplatePrivateDnsNameOptionsSchema: EnumSchema<HostnameTypeLaunchTemplatePrivateDnsNameOptions> =
  s.enumOf<HostnameTypeLaunchTemplatePrivateDnsNameOptions>(HostnameTypeLaunchTemplatePrivateDnsNameOptions);
