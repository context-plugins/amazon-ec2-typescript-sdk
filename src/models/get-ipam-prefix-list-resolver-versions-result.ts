import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamPrefixListResolverVersionSchema,
  type IpamPrefixListResolverVersion,
} from "./ipam-prefix-list-resolver-version.js";

export type GetIpamPrefixListResolverVersionsResult = {
  /** Information about the IPAM prefix list resolver versions. */
  ipamPrefixListResolverVersions?: IpamPrefixListResolverVersion[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamPrefixListResolverVersionsResultSchema: Schema<GetIpamPrefixListResolverVersionsResult> =
  s.object<GetIpamPrefixListResolverVersionsResult>(
    {
      ipamPrefixListResolverVersions: s.optional(s.array(s.lazy(() => ipamPrefixListResolverVersionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ipamPrefixListResolverVersions: "IpamPrefixListResolverVersions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
