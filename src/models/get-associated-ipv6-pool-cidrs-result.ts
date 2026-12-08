import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipv6CidrAssociationSchema, type Ipv6CidrAssociation } from "./ipv6-cidr-association.js";

export type GetAssociatedIpv6PoolCidrsResult = {
  /** Information about the IPv6 CIDR block associations. */
  ipv6CidrAssociations?: Ipv6CidrAssociation[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAssociatedIpv6PoolCidrsResultSchema: Schema<GetAssociatedIpv6PoolCidrsResult> =
  s.object<GetAssociatedIpv6PoolCidrsResult>(
    {
      ipv6CidrAssociations: s.optional(s.array(s.lazy(() => ipv6CidrAssociationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ipv6CidrAssociations: "Ipv6CidrAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
