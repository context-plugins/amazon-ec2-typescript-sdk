import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressTransferSchema, type AddressTransfer } from "./address-transfer.js";

export type DisableAddressTransferResult = {
  addressTransfer?: AddressTransfer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableAddressTransferResultSchema: Schema<DisableAddressTransferResult> =
  s.object<DisableAddressTransferResult>(
    {
      addressTransfer: s.optional(s.lazy(() => addressTransferSchema)),
      _keysMap: {
        addressTransfer: "AddressTransfer",
      },
    },
    { additionalProperties: s.json() },
  );
