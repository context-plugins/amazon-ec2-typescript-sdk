import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamInternetRegistryAssociationCidrSchema,
  type IpamInternetRegistryAssociationCidr,
} from "./ipam-internet-registry-association-cidr.js";

export type GetIpamInternetRegistryAssociationCidrsResult = {
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** The CIDRs registered with the internet registry. */
  ipamInternetRegistryAssociationCidrs?: IpamInternetRegistryAssociationCidr[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamInternetRegistryAssociationCidrsResultSchema: Schema<GetIpamInternetRegistryAssociationCidrsResult> =
  s.object<GetIpamInternetRegistryAssociationCidrsResult>(
    {
      nextToken: s.optional(s.string()),
      ipamInternetRegistryAssociationCidrs: s.optional(
        s.array(s.lazy(() => ipamInternetRegistryAssociationCidrSchema)),
      ),
      _keysMap: {
        nextToken: "NextToken",
        ipamInternetRegistryAssociationCidrs: "IpamInternetRegistryAssociationCidrs",
      },
    },
    { additionalProperties: s.json() },
  );
