import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { productCodeTypeSchema, type ProductCodeType } from "./product-code-type.js";

export type ProductCode = {
  /** The product code. */
  productCodeId?: string;
  /** The type of product code. */
  productCodeType?: ProductCodeType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productCodeSchema: Schema<ProductCode> = s.object<ProductCode>(
  {
    productCodeId: s.optional(s.string()),
    productCodeType: s.optional(s.lazy(() => productCodeTypeSchema)),
    _keysMap: {
      productCodeId: "ProductCodeId",
      productCodeType: "ProductCodeType",
    },
  },
  { additionalProperties: s.json() },
);
