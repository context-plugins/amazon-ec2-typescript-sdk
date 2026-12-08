import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamExternalResourceVerificationTokenSchema,
  type IpamExternalResourceVerificationToken,
} from "./ipam-external-resource-verification-token.js";

export type DescribeIpamExternalResourceVerificationTokensResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Verification tokens. */
  ipamExternalResourceVerificationTokens?: IpamExternalResourceVerificationToken[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIpamExternalResourceVerificationTokensResultSchema: Schema<DescribeIpamExternalResourceVerificationTokensResult> =
  s.object<DescribeIpamExternalResourceVerificationTokensResult>(
    {
      nextToken: s.optional(s.string()),
      ipamExternalResourceVerificationTokens: s.optional(
        s.array(s.lazy(() => ipamExternalResourceVerificationTokenSchema)),
      ),
      _keysMap: {
        nextToken: "NextToken",
        ipamExternalResourceVerificationTokens: "IpamExternalResourceVerificationTokens",
      },
    },
    { additionalProperties: s.json() },
  );
