import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dhcpOptionsSchema, type DhcpOptions } from "./dhcp-options.js";

export type DescribeDhcpOptionsResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Information about the DHCP options sets. */
  dhcpOptions?: DhcpOptions[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDhcpOptionsResultSchema: Schema<DescribeDhcpOptionsResult> =
  s.object<DescribeDhcpOptionsResult>(
    {
      nextToken: s.optional(s.string()),
      dhcpOptions: s.optional(s.array(s.lazy(() => dhcpOptionsSchema))),
      _keysMap: {
        nextToken: "NextToken",
        dhcpOptions: "DhcpOptions",
      },
    },
    { additionalProperties: s.json() },
  );
