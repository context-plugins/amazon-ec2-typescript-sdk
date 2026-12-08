import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The encryption mode for the account encryption control configuration. */
export const ModeVariantGpfqsh = {
  Unmanaged: "unmanaged",
  AttemptMonitor: "attempt-monitor",
  AttemptEnforce: "attempt-enforce",
} as const;
export type ModeVariantGpfqsh = (typeof ModeVariantGpfqsh)[keyof typeof ModeVariantGpfqsh] | (string & {});

export const modeVariantGpfqshSchema: EnumSchema<ModeVariantGpfqsh> =
  s.enumOf<ModeVariantGpfqsh>(ModeVariantGpfqsh);
