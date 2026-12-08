import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Reserved Instance product platform description. */
export const ProductDescriptionVariantTtlxai = {
  LinuxUnix: "Linux/UNIX",
  LinuxUnixAmazonVpc: "Linux/UNIX (Amazon VPC)",
  Windows: "Windows",
  WindowsAmazonVpc: "Windows (Amazon VPC)",
} as const;
export type ProductDescriptionVariantTtlxai =
  | (typeof ProductDescriptionVariantTtlxai)[keyof typeof ProductDescriptionVariantTtlxai]
  | (string & {});

export const productDescriptionVariantTtlxaiSchema: EnumSchema<ProductDescriptionVariantTtlxai> =
  s.enumOf<ProductDescriptionVariantTtlxai>(ProductDescriptionVariantTtlxai);
