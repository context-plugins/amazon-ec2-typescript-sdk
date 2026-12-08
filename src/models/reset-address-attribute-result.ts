import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressAttributeSchema, type AddressAttribute } from "./address-attribute.js";

export type ResetAddressAttributeResult = {
  address?: AddressAttribute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetAddressAttributeResultSchema: Schema<ResetAddressAttributeResult> =
  s.object<ResetAddressAttributeResult>(
    {
      address: s.optional(s.lazy(() => addressAttributeSchema)),
      _keysMap: {
        address: "Address",
      },
    },
    { additionalProperties: s.json() },
  );
