import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The product description associated with the Spot Instance. */
export const ProductDescriptionSpotInstanceRequest = {
  LinuxUnix: "Linux/UNIX",
  LinuxUnixAmazonVpc: "Linux/UNIX (Amazon VPC)",
  Windows: "Windows",
  WindowsAmazonVpc: "Windows (Amazon VPC)",
} as const;
export type ProductDescriptionSpotInstanceRequest =
  | (typeof ProductDescriptionSpotInstanceRequest)[keyof typeof ProductDescriptionSpotInstanceRequest]
  | (string & {});

export const productDescriptionSpotInstanceRequestSchema: EnumSchema<ProductDescriptionSpotInstanceRequest> =
  s.enumOf<ProductDescriptionSpotInstanceRequest>(ProductDescriptionSpotInstanceRequest);
