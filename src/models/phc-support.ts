import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether a local Precision Time Protocol (PTP) hardware clock (PHC) is supported. */
export const PhcSupport = {
  Unsupported: "unsupported",
  Supported: "supported",
} as const;
export type PhcSupport = (typeof PhcSupport)[keyof typeof PhcSupport] | (string & {});

export const phcSupportSchema: EnumSchema<PhcSupport> = s.enumOf<PhcSupport>(PhcSupport);
