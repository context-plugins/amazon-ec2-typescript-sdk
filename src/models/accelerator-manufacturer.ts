import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AcceleratorManufacturer = {
  AmazonWebServices: "amazon-web-services",
  Amd: "amd",
  Nvidia: "nvidia",
  Xilinx: "xilinx",
  Habana: "habana",
} as const;
export type AcceleratorManufacturer =
  | (typeof AcceleratorManufacturer)[keyof typeof AcceleratorManufacturer]
  | (string & {});

export const acceleratorManufacturerSchema: EnumSchema<AcceleratorManufacturer> =
  s.enumOf<AcceleratorManufacturer>(AcceleratorManufacturer);
