import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AcceleratorName = {
  A100: "a100",
  Inferentia: "inferentia",
  K520: "k520",
  K80: "k80",
  M60: "m60",
  RadeonProV520: "radeon-pro-v520",
  T4: "t4",
  Vu9P: "vu9p",
  V100: "v100",
  A10G: "a10g",
  H100: "h100",
  T4G: "t4g",
  L40S: "l40s",
  L4: "l4",
  GaudiHl205: "gaudi-hl-205",
  Inferentia2: "inferentia2",
  Trainium: "trainium",
  Trainium2: "trainium2",
  U30: "u30",
} as const;
export type AcceleratorName = (typeof AcceleratorName)[keyof typeof AcceleratorName] | (string & {});

export const acceleratorNameSchema: EnumSchema<AcceleratorName> = s.enumOf<AcceleratorName>(AcceleratorName);
