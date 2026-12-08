import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamDiscoveredResourceCidrSchema,
  type IpamDiscoveredResourceCidr,
} from "./ipam-discovered-resource-cidr.js";

export type GetIpamDiscoveredResourceCidrsResult = {
  /** Discovered resource CIDRs. */
  ipamDiscoveredResourceCidrs?: IpamDiscoveredResourceCidr[];
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamDiscoveredResourceCidrsResultSchema: Schema<GetIpamDiscoveredResourceCidrsResult> =
  s.object<GetIpamDiscoveredResourceCidrsResult>(
    {
      ipamDiscoveredResourceCidrs: s.optional(s.array(s.lazy(() => ipamDiscoveredResourceCidrSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ipamDiscoveredResourceCidrs: "IpamDiscoveredResourceCidrs",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
