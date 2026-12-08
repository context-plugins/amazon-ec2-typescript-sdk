import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether to enable support for statically configuring multicast group sources for a
 * domain.
 */
export const StaticSourcesSupport = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type StaticSourcesSupport =
  | (typeof StaticSourcesSupport)[keyof typeof StaticSourcesSupport]
  | (string & {});

export const staticSourcesSupportSchema: EnumSchema<StaticSourcesSupport> =
  s.enumOf<StaticSourcesSupport>(StaticSourcesSupport);
