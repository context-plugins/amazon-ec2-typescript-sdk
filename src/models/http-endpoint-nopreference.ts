import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables or disables the IMDS endpoint on an instance. When disabled, the instance metadata can't
 * be accessed.
 */
export const HttpEndpointNopreference = {
  Disabled: "disabled",
  Enabled: "enabled",
  NoPreference: "no-preference",
} as const;
export type HttpEndpointNopreference =
  | (typeof HttpEndpointNopreference)[keyof typeof HttpEndpointNopreference]
  | (string & {});

export const httpEndpointNopreferenceSchema: EnumSchema<HttpEndpointNopreference> =
  s.enumOf<HttpEndpointNopreference>(HttpEndpointNopreference);
