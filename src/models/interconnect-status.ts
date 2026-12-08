import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the high-bandwidth accelerator interconnect. Possible states include: ok the
 * accelerator interconnect is healthy. impaired - accelerator interconnect communication is
 * impaired. insufficient-data - insufficient data to determine accelerator interconnect status.
 */
export const InterconnectStatus = {
  Ok: "ok",
  Impaired: "impaired",
  InsufficientData: "insufficient-data",
} as const;
export type InterconnectStatus = (typeof InterconnectStatus)[keyof typeof InterconnectStatus] | (string & {});

export const interconnectStatusSchema: EnumSchema<InterconnectStatus> =
  s.enumOf<InterconnectStatus>(InterconnectStatus);
