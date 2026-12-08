import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Elastic IP address transfer status. */
export const AddressTransferStatus = {
  Pending: "pending",
  Disabled: "disabled",
  Accepted: "accepted",
} as const;
export type AddressTransferStatus =
  | (typeof AddressTransferStatus)[keyof typeof AddressTransferStatus]
  | (string & {});

export const addressTransferStatusSchema: EnumSchema<AddressTransferStatus> =
  s.enumOf<AddressTransferStatus>(AddressTransferStatus);
