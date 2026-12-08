import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityBlockExtensionSchema, type CapacityBlockExtension } from "./capacity-block-extension.js";

export type PurchaseCapacityBlockExtensionResult = {
  /** The purchased Capacity Block extensions. */
  capacityBlockExtensions?: CapacityBlockExtension[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const purchaseCapacityBlockExtensionResultSchema: Schema<PurchaseCapacityBlockExtensionResult> =
  s.object<PurchaseCapacityBlockExtensionResult>(
    {
      capacityBlockExtensions: s.optional(s.array(s.lazy(() => capacityBlockExtensionSchema))),
      _keysMap: {
        capacityBlockExtensions: "CapacityBlockExtensions",
      },
    },
    { additionalProperties: s.json() },
  );
