import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamDiscoveredPublicAddressSchema,
  type IpamDiscoveredPublicAddress,
} from "./ipam-discovered-public-address.js";

export type GetIpamDiscoveredPublicAddressesResult = {
  /** IPAM discovered public addresses. */
  ipamDiscoveredPublicAddresses?: IpamDiscoveredPublicAddress[];
  /** The oldest successful resource discovery time. */
  oldestSampleTime?: Date;
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamDiscoveredPublicAddressesResultSchema: Schema<GetIpamDiscoveredPublicAddressesResult> =
  s.object<GetIpamDiscoveredPublicAddressesResult>(
    {
      ipamDiscoveredPublicAddresses: s.optional(s.array(s.lazy(() => ipamDiscoveredPublicAddressSchema))),
      oldestSampleTime: s.optional(s.dateTime()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ipamDiscoveredPublicAddresses: "IpamDiscoveredPublicAddresses",
        oldestSampleTime: "OldestSampleTime",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
