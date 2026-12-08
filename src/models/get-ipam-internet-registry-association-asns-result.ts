import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamInternetRegistryAssociationAsnSchema,
  type IpamInternetRegistryAssociationAsn,
} from "./ipam-internet-registry-association-asn.js";

export type GetIpamInternetRegistryAssociationAsnsResult = {
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** The ASNs registered with the internet registry. */
  ipamInternetRegistryAssociationAsns?: IpamInternetRegistryAssociationAsn[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamInternetRegistryAssociationAsnsResultSchema: Schema<GetIpamInternetRegistryAssociationAsnsResult> =
  s.object<GetIpamInternetRegistryAssociationAsnsResult>(
    {
      nextToken: s.optional(s.string()),
      ipamInternetRegistryAssociationAsns: s.optional(
        s.array(s.lazy(() => ipamInternetRegistryAssociationAsnSchema)),
      ),
      _keysMap: {
        nextToken: "NextToken",
        ipamInternetRegistryAssociationAsns: "IpamInternetRegistryAssociationAsns",
      },
    },
    { additionalProperties: s.json() },
  );
