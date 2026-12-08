import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  advertisementTypeIpamRouteProtectionFindingSchema,
  type AdvertisementTypeIpamRouteProtectionFinding,
} from "./advertisement-type-ipam-route-protection-finding.js";
import {
  ipamRouteOriginAuthorizationSchema,
  type IpamRouteOriginAuthorization,
} from "./ipam-route-origin-authorization.js";
import { ipamRouteOverlapSchema, type IpamRouteOverlap } from "./ipam-route-overlap.js";
import { rpkiStatusSchema, type RpkiStatus } from "./rpki-status.js";
import { rpkiStrengthSchema, type RpkiStrength } from "./rpki-strength.js";
import { stateAdvertisedSchema, type StateAdvertised } from "./state-advertised.js";

export type IpamRouteProtectionFinding = {
  /** The ID of the resource owner. */
  resourceOwnerId?: string;
  /** The Amazon Web Services Region of the resource. */
  resourceRegion?: string;
  /** The ID of the IPAM pool associated with the finding. */
  ipamPoolId?: string;
  /** The IP address prefix in CIDR notation. */
  cidr?: string;
  /**
   * The state of the BYOIP CIDR. Possible values: advertised - The CIDR is being advertised.
   * deprovisioned - The CIDR has been deprovisioned. failed-deprovision - Deprovisioning failed.
   * failed-provision - Provisioning failed. pending-deprovision - Deprovisioning is in progress.
   * pending-provision - Provisioning is in progress. provisioned - The CIDR is provisioned.
   * provisioned-not-publicly-advertisable - The CIDR is provisioned but not publicly advertisable.
   */
  state?: StateAdvertised;
  /**
   * The advertisement type. Possible values: regional - The IP address is advertised from a single
   * location (regional services such as Amazon EC2). global - The IP address is advertised from
   * multiple global locations simultaneously (global services such as Amazon CloudFront).
   */
  advertisementType?: AdvertisementTypeIpamRouteProtectionFinding;
  /** The network border group. */
  networkBorderGroup?: string;
  /** The ID of the BYOIP pool. */
  poolId?: string;
  /** The Autonomous System Number (ASN) that originates the route. */
  asn?: string;
  /**
   * The RPKI validation status of the route. Possible values: valid - The route has a matching ROA
   * that covers the prefix and origin ASN. invalid - The route has a ROA for the prefix, but the
   * origin ASN or prefix length does not match. unknown - No ROA exists for the prefix, so RPKI
   * validation cannot be performed.
   */
  rpkiStatus?: RpkiStatus;
  /**
   * The RPKI enforcement strength for the route. Possible values: strict - Invalid routes are
   * rejected. permissive - Invalid routes are accepted but flagged.
   */
  rpkiStrength?: RpkiStrength;
  /** The Route Origin Authorizations (ROAs) that cover the prefix. */
  roas?: IpamRouteOriginAuthorization[];
  /** The overlapping routes detected for this prefix. */
  routeOverlaps?: IpamRouteOverlap[];
  /** The time when the route was last sampled. */
  sampleTime?: Date;
  /** The time when the ROA data was last sampled. */
  roaSampleTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamRouteProtectionFindingSchema: Schema<IpamRouteProtectionFinding> =
  s.object<IpamRouteProtectionFinding>(
    {
      resourceOwnerId: s.optional(s.string()),
      resourceRegion: s.optional(s.string()),
      ipamPoolId: s.optional(s.string()),
      cidr: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAdvertisedSchema)),
      advertisementType: s.optional(s.lazy(() => advertisementTypeIpamRouteProtectionFindingSchema)),
      networkBorderGroup: s.optional(s.string()),
      poolId: s.optional(s.string()),
      asn: s.optional(s.string()),
      rpkiStatus: s.optional(s.lazy(() => rpkiStatusSchema)),
      rpkiStrength: s.optional(s.lazy(() => rpkiStrengthSchema)),
      roas: s.optional(s.array(s.lazy(() => ipamRouteOriginAuthorizationSchema))),
      routeOverlaps: s.optional(s.array(s.lazy(() => ipamRouteOverlapSchema))),
      sampleTime: s.optional(s.dateTime()),
      roaSampleTime: s.optional(s.dateTime()),
      _keysMap: {
        resourceOwnerId: "ResourceOwnerId",
        resourceRegion: "ResourceRegion",
        ipamPoolId: "IpamPoolId",
        cidr: "Cidr",
        state: "State",
        advertisementType: "AdvertisementType",
        networkBorderGroup: "NetworkBorderGroup",
        poolId: "PoolId",
        asn: "Asn",
        rpkiStatus: "RpkiStatus",
        rpkiStrength: "RpkiStrength",
        roas: "Roas",
        routeOverlaps: "RouteOverlaps",
        sampleTime: "SampleTime",
        roaSampleTime: "RoaSampleTime",
      },
    },
    { additionalProperties: s.json() },
  );
