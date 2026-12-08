import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The default visibility setting for managed resources. Valid values: hidden | visible. */
export const DefaultVisibilityVariantCagary = {
  Hidden: "hidden",
  Visible: "visible",
} as const;
export type DefaultVisibilityVariantCagary =
  | (typeof DefaultVisibilityVariantCagary)[keyof typeof DefaultVisibilityVariantCagary]
  | (string & {});

export const defaultVisibilityVariantCagarySchema: EnumSchema<DefaultVisibilityVariantCagary> =
  s.enumOf<DefaultVisibilityVariantCagary>(DefaultVisibilityVariantCagary);
