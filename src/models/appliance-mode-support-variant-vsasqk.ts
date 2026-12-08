import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enable or disable support for appliance mode. If enabled, a traffic flow between a source and
 * destination uses the same Availability Zone for the VPC attachment for the lifetime of that flow.
 * The default is disable.
 */
export const ApplianceModeSupportVariantVsasqk = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type ApplianceModeSupportVariantVsasqk =
  | (typeof ApplianceModeSupportVariantVsasqk)[keyof typeof ApplianceModeSupportVariantVsasqk]
  | (string & {});

export const applianceModeSupportVariantVsasqkSchema: EnumSchema<ApplianceModeSupportVariantVsasqk> =
  s.enumOf<ApplianceModeSupportVariantVsasqk>(ApplianceModeSupportVariantVsasqk);
