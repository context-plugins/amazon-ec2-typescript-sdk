import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  verifiedAccessTrustProviderSchema,
  type VerifiedAccessTrustProvider,
} from "./verified-access-trust-provider.js";

export type DescribeVerifiedAccessTrustProvidersResult = {
  /** Details about the Verified Access trust providers. */
  verifiedAccessTrustProviders?: VerifiedAccessTrustProvider[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVerifiedAccessTrustProvidersResultSchema: Schema<DescribeVerifiedAccessTrustProvidersResult> =
  s.object<DescribeVerifiedAccessTrustProvidersResult>(
    {
      verifiedAccessTrustProviders: s.optional(s.array(s.lazy(() => verifiedAccessTrustProviderSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        verifiedAccessTrustProviders: "VerifiedAccessTrustProviders",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
