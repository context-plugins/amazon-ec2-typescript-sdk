import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetIpamRoutingPolicyRegistrationsRequest = {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM internet registry association. */
  ipamInternetRegistryAssociationId: string;
  /** Filter results to a specific CIDR prefix. */
  cidr?: string;
  /**
   * The maximum number of results to return in a single call. If not specified, all available
   * results are returned. To retrieve the remaining results, make another call with the returned
   * nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamRoutingPolicyRegistrationsRequestSchema: Schema<GetIpamRoutingPolicyRegistrationsRequest> =
  s.object<GetIpamRoutingPolicyRegistrationsRequest>(
    {
      dryRun: s.optional(s.boolean()),
      ipamInternetRegistryAssociationId: s.string(),
      cidr: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        ipamInternetRegistryAssociationId: "IpamInternetRegistryAssociationId",
        cidr: "Cidr",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
