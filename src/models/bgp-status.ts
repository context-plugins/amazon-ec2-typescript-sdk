import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The BGP status. */
export const BgpStatus = {
  Up: "up",
  Down: "down",
} as const;
export type BgpStatus = (typeof BgpStatus)[keyof typeof BgpStatus] | (string & {});

export const bgpStatusSchema: EnumSchema<BgpStatus> = s.enumOf<BgpStatus>(BgpStatus);
