import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specify whether to enable the self-service portal for the Client VPN endpoint. */
export const SelfServicePortalVariantQfajct = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type SelfServicePortalVariantQfajct =
  | (typeof SelfServicePortalVariantQfajct)[keyof typeof SelfServicePortalVariantQfajct]
  | (string & {});

export const selfServicePortalVariantQfajctSchema: EnumSchema<SelfServicePortalVariantQfajct> =
  s.enumOf<SelfServicePortalVariantQfajct>(SelfServicePortalVariantQfajct);
