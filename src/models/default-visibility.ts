import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The default visibility setting for managed resources. A value of hidden indicates that managed
 * resources are not included in Describe operation responses by default. A value of visible
 * indicates that managed resources are included by default.
 */
export const DefaultVisibility = {
  Hidden: "hidden",
  Visible: "visible",
} as const;
export type DefaultVisibility = (typeof DefaultVisibility)[keyof typeof DefaultVisibility] | (string & {});

export const defaultVisibilitySchema: EnumSchema<DefaultVisibility> =
  s.enumOf<DefaultVisibility>(DefaultVisibility);
