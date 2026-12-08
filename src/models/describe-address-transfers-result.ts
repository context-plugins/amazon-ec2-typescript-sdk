import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressTransferSchema, type AddressTransfer } from "./address-transfer.js";

export type DescribeAddressTransfersResult = {
  /** The Elastic IP address transfer. */
  addressTransfers?: AddressTransfer[];
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAddressTransfersResultSchema: Schema<DescribeAddressTransfersResult> =
  s.object<DescribeAddressTransfersResult>(
    {
      addressTransfers: s.optional(s.array(s.lazy(() => addressTransferSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        addressTransfers: "AddressTransfers",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
