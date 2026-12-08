import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The platform. This value is windows for Windows instances; otherwise, it is empty. */
export const PlatformInstance = {
  Windows: "Windows",
} as const;
export type PlatformInstance = (typeof PlatformInstance)[keyof typeof PlatformInstance] | (string & {});

export const platformInstanceSchema: EnumSchema<PlatformInstance> =
  s.enumOf<PlatformInstance>(PlatformInstance);
