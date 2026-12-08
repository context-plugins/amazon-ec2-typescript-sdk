import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamDiscoveredAccountSchema, type IpamDiscoveredAccount } from "./ipam-discovered-account.js";

export type GetIpamDiscoveredAccountsResult = {
  /** Discovered accounts. */
  ipamDiscoveredAccounts?: IpamDiscoveredAccount[];
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamDiscoveredAccountsResultSchema: Schema<GetIpamDiscoveredAccountsResult> =
  s.object<GetIpamDiscoveredAccountsResult>(
    {
      ipamDiscoveredAccounts: s.optional(s.array(s.lazy(() => ipamDiscoveredAccountSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ipamDiscoveredAccounts: "IpamDiscoveredAccounts",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
