import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The target virtualization environment. */
export const TargetEnvironment = {
  Citrix: "citrix",
  Vmware: "vmware",
  Microsoft: "microsoft",
} as const;
export type TargetEnvironment = (typeof TargetEnvironment)[keyof typeof TargetEnvironment] | (string & {});

export const targetEnvironmentSchema: EnumSchema<TargetEnvironment> =
  s.enumOf<TargetEnvironment>(TargetEnvironment);
