import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressAttributeSchema, type AddressAttribute } from "./address-attribute.js";

export type ModifyAddressAttributeResult = {
  address?: AddressAttribute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyAddressAttributeResultSchema: Schema<ModifyAddressAttributeResult> =
  s.object<ModifyAddressAttributeResult>(
    {
      address: s.optional(s.lazy(() => addressAttributeSchema)),
      _keysMap: {
        address: "Address",
      },
    },
    { additionalProperties: s.json() },
  );
