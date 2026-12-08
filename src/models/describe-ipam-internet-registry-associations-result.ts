import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamInternetRegistryAssociationSchema,
  type IpamInternetRegistryAssociation,
} from "./ipam-internet-registry-association.js";

export type DescribeIpamInternetRegistryAssociationsResult = {
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** The internet registry associations. */
  ipamInternetRegistryAssociations?: IpamInternetRegistryAssociation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIpamInternetRegistryAssociationsResultSchema: Schema<DescribeIpamInternetRegistryAssociationsResult> =
  s.object<DescribeIpamInternetRegistryAssociationsResult>(
    {
      nextToken: s.optional(s.string()),
      ipamInternetRegistryAssociations: s.optional(
        s.array(s.lazy(() => ipamInternetRegistryAssociationSchema)),
      ),
      _keysMap: {
        nextToken: "NextToken",
        ipamInternetRegistryAssociations: "IpamInternetRegistryAssociations",
      },
    },
    { additionalProperties: s.json() },
  );
