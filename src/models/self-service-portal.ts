import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether to enable the self-service portal for the Client VPN endpoint. Default Value:
 * enabled
 */
export const SelfServicePortal = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type SelfServicePortal = (typeof SelfServicePortal)[keyof typeof SelfServicePortal] | (string & {});

export const selfServicePortalSchema: EnumSchema<SelfServicePortal> =
  s.enumOf<SelfServicePortal>(SelfServicePortal);
