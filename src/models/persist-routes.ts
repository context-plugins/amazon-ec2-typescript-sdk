import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether routes should be persisted after all BGP sessions are terminated. */
export const PersistRoutes = {
  Enable: "enable",
  Disable: "disable",
  Reset: "reset",
} as const;
export type PersistRoutes = (typeof PersistRoutes)[keyof typeof PersistRoutes] | (string & {});

export const persistRoutesSchema: EnumSchema<PersistRoutes> = s.enumOf<PersistRoutes>(PersistRoutes);
