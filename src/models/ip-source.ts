import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source that allocated the IP address space. byoip or amazon indicates public IP address space
 * allocated by Amazon or space that you have allocated with Bring your own IP (BYOIP). none
 * indicates private space.
 */
export const IpSource = {
  Amazon: "amazon",
  Byoip: "byoip",
  None: "none",
} as const;
export type IpSource = (typeof IpSource)[keyof typeof IpSource] | (string & {});

export const ipSourceSchema: EnumSchema<IpSource> = s.enumOf<IpSource>(IpSource);
