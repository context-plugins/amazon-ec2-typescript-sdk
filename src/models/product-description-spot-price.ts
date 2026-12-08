import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A general description of the AMI. */
export const ProductDescriptionSpotPrice = {
  LinuxUnix: "Linux/UNIX",
  LinuxUnixAmazonVpc: "Linux/UNIX (Amazon VPC)",
  Windows: "Windows",
  WindowsAmazonVpc: "Windows (Amazon VPC)",
} as const;
export type ProductDescriptionSpotPrice =
  | (typeof ProductDescriptionSpotPrice)[keyof typeof ProductDescriptionSpotPrice]
  | (string & {});

export const productDescriptionSpotPriceSchema: EnumSchema<ProductDescriptionSpotPrice> =
  s.enumOf<ProductDescriptionSpotPrice>(ProductDescriptionSpotPrice);
