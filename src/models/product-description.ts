import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Reserved Instance product platform description. Instances that include (Amazon VPC) in the
 * description are for use with Amazon VPC.
 */
export const ProductDescription = {
  LinuxUnix: "Linux/UNIX",
  LinuxUnixAmazonVpc: "Linux/UNIX (Amazon VPC)",
  Windows: "Windows",
  WindowsAmazonVpc: "Windows (Amazon VPC)",
} as const;
export type ProductDescription = (typeof ProductDescription)[keyof typeof ProductDescription] | (string & {});

export const productDescriptionSchema: EnumSchema<ProductDescription> =
  s.enumOf<ProductDescription>(ProductDescription);
