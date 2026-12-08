import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamPrefixListResolverVersionEntrySchema,
  type IpamPrefixListResolverVersionEntry,
} from "./ipam-prefix-list-resolver-version-entry.js";

export type GetIpamPrefixListResolverVersionEntriesResult = {
  /** The CIDR entries for the specified resolver version. */
  entries?: IpamPrefixListResolverVersionEntry[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamPrefixListResolverVersionEntriesResultSchema: Schema<GetIpamPrefixListResolverVersionEntriesResult> =
  s.object<GetIpamPrefixListResolverVersionEntriesResult>(
    {
      entries: s.optional(s.array(s.lazy(() => ipamPrefixListResolverVersionEntrySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        entries: "Entries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
