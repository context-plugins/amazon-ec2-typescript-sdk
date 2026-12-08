import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type GetCoipPoolUsageRequest = {
  /** The ID of the address pool. */
  poolId: string;
  /**
   * One or more filters. coip-address-usage.allocation-id - The allocation ID of the address.
   * coip-address-usage.aws-account-id - The ID of the Amazon Web Services account that is using the
   * customer-owned IP address. coip-address-usage.aws-service - The Amazon Web Services service
   * that is using the customer-owned IP address. coip-address-usage.co-ip - The customer-owned IP
   * address.
   */
  filters?: Filter[];
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCoipPoolUsageRequestSchema: Schema<GetCoipPoolUsageRequest> =
  s.object<GetCoipPoolUsageRequest>(
    {
      poolId: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        poolId: "PoolId",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
