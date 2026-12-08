import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamPrefixListResolverTargetSchema,
  type IpamPrefixListResolverTarget,
} from "./ipam-prefix-list-resolver-target.js";

export type DescribeIpamPrefixListResolverTargetsResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Information about the IPAM prefix list resolver Targets. */
  ipamPrefixListResolverTargets?: IpamPrefixListResolverTarget[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIpamPrefixListResolverTargetsResultSchema: Schema<DescribeIpamPrefixListResolverTargetsResult> =
  s.object<DescribeIpamPrefixListResolverTargetsResult>(
    {
      nextToken: s.optional(s.string()),
      ipamPrefixListResolverTargets: s.optional(s.array(s.lazy(() => ipamPrefixListResolverTargetSchema))),
      _keysMap: {
        nextToken: "NextToken",
        ipamPrefixListResolverTargets: "IpamPrefixListResolverTargets",
      },
    },
    { additionalProperties: s.json() },
  );
