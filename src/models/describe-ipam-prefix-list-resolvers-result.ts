import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamPrefixListResolverSchema, type IpamPrefixListResolver } from "./ipam-prefix-list-resolver.js";

export type DescribeIpamPrefixListResolversResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Information about the IPAM prefix list resolvers. */
  ipamPrefixListResolvers?: IpamPrefixListResolver[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIpamPrefixListResolversResultSchema: Schema<DescribeIpamPrefixListResolversResult> =
  s.object<DescribeIpamPrefixListResolversResult>(
    {
      nextToken: s.optional(s.string()),
      ipamPrefixListResolvers: s.optional(s.array(s.lazy(() => ipamPrefixListResolverSchema))),
      _keysMap: {
        nextToken: "NextToken",
        ipamPrefixListResolvers: "IpamPrefixListResolvers",
      },
    },
    { additionalProperties: s.json() },
  );
