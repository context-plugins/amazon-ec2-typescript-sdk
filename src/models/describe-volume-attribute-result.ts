import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeBooleanValueSchema, type AttributeBooleanValue } from "./attribute-boolean-value.js";
import { productCodeSchema, type ProductCode } from "./product-code.js";

export type DescribeVolumeAttributeResult = {
  autoEnableIo?: AttributeBooleanValue;
  /** A list of product codes. */
  productCodes?: ProductCode[];
  /** The ID of the volume. */
  volumeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVolumeAttributeResultSchema: Schema<DescribeVolumeAttributeResult> =
  s.object<DescribeVolumeAttributeResult>(
    {
      autoEnableIo: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      productCodes: s.optional(s.array(s.lazy(() => productCodeSchema))),
      volumeId: s.optional(s.string()),
      _keysMap: {
        autoEnableIo: "AutoEnableIO",
        productCodes: "ProductCodes",
        volumeId: "VolumeId",
      },
    },
    { additionalProperties: s.json() },
  );
