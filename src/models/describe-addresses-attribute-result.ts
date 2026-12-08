import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressAttributeSchema, type AddressAttribute } from "./address-attribute.js";

export type DescribeAddressesAttributeResult = {
  /** Information about the IP addresses. */
  addresses?: AddressAttribute[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAddressesAttributeResultSchema: Schema<DescribeAddressesAttributeResult> =
  s.object<DescribeAddressesAttributeResult>(
    {
      addresses: s.optional(s.array(s.lazy(() => addressAttributeSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        addresses: "Addresses",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
