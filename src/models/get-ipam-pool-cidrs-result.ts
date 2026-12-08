import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamPoolCidrSchema, type IpamPoolCidr } from "./ipam-pool-cidr.js";

export type GetIpamPoolCidrsResult = {
  /** Information about the CIDRs provisioned to an IPAM pool. */
  ipamPoolCidrs?: IpamPoolCidr[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamPoolCidrsResultSchema: Schema<GetIpamPoolCidrsResult> = s.object<GetIpamPoolCidrsResult>(
  {
    ipamPoolCidrs: s.optional(s.array(s.lazy(() => ipamPoolCidrSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      ipamPoolCidrs: "IpamPoolCidrs",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
