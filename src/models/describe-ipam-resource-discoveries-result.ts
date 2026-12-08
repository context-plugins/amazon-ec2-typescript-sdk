import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamResourceDiscoverySchema, type IpamResourceDiscovery } from "./ipam-resource-discovery.js";

export type DescribeIpamResourceDiscoveriesResult = {
  /** The resource discoveries. */
  ipamResourceDiscoveries?: IpamResourceDiscovery[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIpamResourceDiscoveriesResultSchema: Schema<DescribeIpamResourceDiscoveriesResult> =
  s.object<DescribeIpamResourceDiscoveriesResult>(
    {
      ipamResourceDiscoveries: s.optional(s.array(s.lazy(() => ipamResourceDiscoverySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ipamResourceDiscoveries: "IpamResourceDiscoveries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
