import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables or disables the HTTP metadata endpoint on your instances. If this parameter is not
 * specified, the existing state is maintained. If you specify a value of disabled, you cannot
 * access your instance metadata.
 */
export const HttpEndpointVariantVnhdgf = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type HttpEndpointVariantVnhdgf =
  | (typeof HttpEndpointVariantVnhdgf)[keyof typeof HttpEndpointVariantVnhdgf]
  | (string & {});

export const httpEndpointVariantVnhdgfSchema: EnumSchema<HttpEndpointVariantVnhdgf> =
  s.enumOf<HttpEndpointVariantVnhdgf>(HttpEndpointVariantVnhdgf);
