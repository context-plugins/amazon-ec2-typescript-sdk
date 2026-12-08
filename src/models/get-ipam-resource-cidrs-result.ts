import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamResourceCidrSchema, type IpamResourceCidr } from "./ipam-resource-cidr.js";

export type GetIpamResourceCidrsResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** The resource CIDRs. */
  ipamResourceCidrs?: IpamResourceCidr[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamResourceCidrsResultSchema: Schema<GetIpamResourceCidrsResult> =
  s.object<GetIpamResourceCidrsResult>(
    {
      nextToken: s.optional(s.string()),
      ipamResourceCidrs: s.optional(s.array(s.lazy(() => ipamResourceCidrSchema))),
      _keysMap: {
        nextToken: "NextToken",
        ipamResourceCidrs: "IpamResourceCidrs",
      },
    },
    { additionalProperties: s.json() },
  );
