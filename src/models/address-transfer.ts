import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressTransferStatusSchema, type AddressTransferStatus } from "./address-transfer-status.js";

export type AddressTransfer = {
  /** The Elastic IP address being transferred. */
  publicIp?: string;
  /** The allocation ID of an Elastic IP address. */
  allocationId?: string;
  /** The ID of the account that you want to transfer the Elastic IP address to. */
  transferAccountId?: string;
  /**
   * The timestamp when the Elastic IP address transfer expired. When the source account starts the
   * transfer, the transfer account has seven hours to allocate the Elastic IP address to complete
   * the transfer, or the Elastic IP address will return to its original owner.
   */
  transferOfferExpirationTimestamp?: Date;
  /** The timestamp when the Elastic IP address transfer was accepted. */
  transferOfferAcceptedTimestamp?: Date;
  /** The Elastic IP address transfer status. */
  addressTransferStatus?: AddressTransferStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressTransferSchema: Schema<AddressTransfer> = s.object<AddressTransfer>(
  {
    publicIp: s.optional(s.string()),
    allocationId: s.optional(s.string()),
    transferAccountId: s.optional(s.string()),
    transferOfferExpirationTimestamp: s.optional(s.dateTime()),
    transferOfferAcceptedTimestamp: s.optional(s.dateTime()),
    addressTransferStatus: s.optional(s.lazy(() => addressTransferStatusSchema)),
    _keysMap: {
      publicIp: "PublicIp",
      allocationId: "AllocationId",
      transferAccountId: "TransferAccountId",
      transferOfferExpirationTimestamp: "TransferOfferExpirationTimestamp",
      transferOfferAcceptedTimestamp: "TransferOfferAcceptedTimestamp",
      addressTransferStatus: "AddressTransferStatus",
    },
  },
  { additionalProperties: s.json() },
);
