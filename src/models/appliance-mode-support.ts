import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether appliance mode support is enabled. */
export const ApplianceModeSupport = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type ApplianceModeSupport =
  | (typeof ApplianceModeSupport)[keyof typeof ApplianceModeSupport]
  | (string & {});

export const applianceModeSupportSchema: EnumSchema<ApplianceModeSupport> =
  s.enumOf<ApplianceModeSupport>(ApplianceModeSupport);
