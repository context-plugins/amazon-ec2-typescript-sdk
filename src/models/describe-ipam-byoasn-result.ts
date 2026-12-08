import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { byoasnSchema, type Byoasn } from "./byoasn.js";

export type DescribeIpamByoasnResult = {
  /** ASN and BYOIP CIDR associations. */
  byoasns?: Byoasn[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIpamByoasnResultSchema: Schema<DescribeIpamByoasnResult> =
  s.object<DescribeIpamByoasnResult>(
    {
      byoasns: s.optional(s.array(s.lazy(() => byoasnSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        byoasns: "Byoasns",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
