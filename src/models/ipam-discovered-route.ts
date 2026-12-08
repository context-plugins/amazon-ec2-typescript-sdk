import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advertisementTypeSchema, type AdvertisementType } from "./advertisement-type.js";
import { stateAdvertisedSchema, type StateAdvertised } from "./state-advertised.js";

export type IpamDiscoveredRoute = {
  /** The ID of the IPAM resource discovery that discovered the route. */
  ipamResourceDiscoveryId?: string;
  /** The Amazon Web Services Region where the route was discovered. */
  resourceRegion?: string;
  /** The ID of the resource owner. */
  resourceOwnerId?: string;
  /** The IP address prefix of the discovered route in CIDR notation. */
  cidr?: string;
  /** The Autonomous System Number (ASN) that originates the route. */
  asn?: string;
  /**
   * The state of the BYOIP CIDR. Possible values: advertised - The CIDR is being advertised.
   * deprovisioned - The CIDR has been deprovisioned. failed-deprovision - Deprovisioning failed.
   * failed-provision - Provisioning failed. pending-deprovision - Deprovisioning is in progress.
   * pending-provision - Provisioning is in progress. provisioned - The CIDR is provisioned.
   * provisioned-not-publicly-advertisable - The CIDR is provisioned but not publicly advertisable.
   */
  state?: StateAdvertised;
  /**
   * The advertisement type of the route. Possible values: regional - The IP address is advertised
   * from a single location (regional services such as Amazon EC2). global - The IP address is
   * advertised from multiple global locations simultaneously (global services such as Amazon
   * CloudFront).
   */
  advertisementType?: AdvertisementType;
  /** The network border group for the route. */
  networkBorderGroup?: string;
  /** The ID of the BYOIP pool associated with the route. */
  poolId?: string;
  /** The ID of the IPAM pool associated with the route. */
  ipamPoolId?: string;
  /** The time when the route was last sampled. */
  sampleTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamDiscoveredRouteSchema: Schema<IpamDiscoveredRoute> = s.object<IpamDiscoveredRoute>(
  {
    ipamResourceDiscoveryId: s.optional(s.string()),
    resourceRegion: s.optional(s.string()),
    resourceOwnerId: s.optional(s.string()),
    cidr: s.optional(s.string()),
    asn: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAdvertisedSchema)),
    advertisementType: s.optional(s.lazy(() => advertisementTypeSchema)),
    networkBorderGroup: s.optional(s.string()),
    poolId: s.optional(s.string()),
    ipamPoolId: s.optional(s.string()),
    sampleTime: s.optional(s.dateTime()),
    _keysMap: {
      ipamResourceDiscoveryId: "IpamResourceDiscoveryId",
      resourceRegion: "ResourceRegion",
      resourceOwnerId: "ResourceOwnerId",
      cidr: "Cidr",
      asn: "Asn",
      state: "State",
      advertisementType: "AdvertisementType",
      networkBorderGroup: "NetworkBorderGroup",
      poolId: "PoolId",
      ipamPoolId: "IpamPoolId",
      sampleTime: "SampleTime",
    },
  },
  { additionalProperties: s.json() },
);
