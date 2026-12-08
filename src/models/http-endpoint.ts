import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables or disables the HTTP metadata endpoint on your instances. enabled - The HTTP metadata
 * endpoint is enabled. disabled - The HTTP metadata endpoint is disabled.
 */
export const HttpEndpoint = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type HttpEndpoint = (typeof HttpEndpoint)[keyof typeof HttpEndpoint] | (string & {});

export const httpEndpointSchema: EnumSchema<HttpEndpoint> = s.enumOf<HttpEndpoint>(HttpEndpoint);
