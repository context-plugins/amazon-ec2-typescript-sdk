import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressSchema, type Address } from "./address.js";

export type DescribeAddressesResult = {
  /** Information about the Elastic IP addresses. */
  addresses?: Address[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAddressesResultSchema: Schema<DescribeAddressesResult> =
  s.object<DescribeAddressesResult>(
    {
      addresses: s.optional(s.array(s.lazy(() => addressSchema))),
      _keysMap: {
        addresses: "Addresses",
      },
    },
    { additionalProperties: s.json() },
  );
