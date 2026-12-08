import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  availabilityZoneGeographySchema,
  type AvailabilityZoneGeography,
} from "./availability-zone-geography.js";
import { availabilityZoneMessageSchema, type AvailabilityZoneMessage } from "./availability-zone-message.js";
import {
  availabilityZoneSubGeographySchema,
  type AvailabilityZoneSubGeography,
} from "./availability-zone-sub-geography.js";
import { optInStatusSchema, type OptInStatus } from "./opt-in-status.js";
import { stateAvailabilityZoneSchema, type StateAvailabilityZone } from "./state-availability-zone.js";

export type AvailabilityZone = {
  /**
   * For Availability Zones, this parameter always has the value of opt-in-not-required. For Local
   * Zones and Wavelength Zones, this parameter is the opt-in status. The possible values are
   * opted-in and not-opted-in.
   */
  optInStatus?: OptInStatus;
  /** Any messages about the Availability Zone, Local Zone, or Wavelength Zone. */
  messages?: AvailabilityZoneMessage[];
  /** The name of the Region. */
  regionName?: string;
  /** The name of the Availability Zone, Local Zone, or Wavelength Zone. */
  zoneName?: string;
  /** The ID of the Availability Zone, Local Zone, or Wavelength Zone. */
  zoneId?: string;
  /**
   * The name of the zone group. For example: Availability Zones - us-east-1-zg-1 Local Zones -
   * us-west-2-lax-1 Wavelength Zones - us-east-1-wl1-bos-wlz-1
   */
  groupName?: string;
  /** The name of the network border group. */
  networkBorderGroup?: string;
  /** The type of zone. Valid values: availability-zone | local-zone | wavelength-zone */
  zoneType?: string;
  /**
   * The name of the zone that handles some of the Local Zone or Wavelength Zone control plane
   * operations, such as API calls.
   */
  parentZoneName?: string;
  /**
   * The ID of the zone that handles some of the Local Zone or Wavelength Zone control plane
   * operations, such as API calls.
   */
  parentZoneId?: string;
  /** The long name of the Availability Zone group, Local Zone group, or Wavelength Zone group. */
  groupLongName?: string;
  /**
   * The geography information for the Availability Zone or Local Zone. The geography is returned as
   * a list.
   */
  geography?: AvailabilityZoneGeography[];
  /**
   * The sub-geography information for the Availability Zone or Local Zone. The sub-geography is
   * returned as a list.
   */
  subGeography?: AvailabilityZoneSubGeography[];
  /**
   * The state of the Availability Zone, Local Zone, or Wavelength Zone. The possible values are
   * available, unavailable, and constrained.
   */
  state?: StateAvailabilityZone;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availabilityZoneSchema: Schema<AvailabilityZone> = s.object<AvailabilityZone>(
  {
    optInStatus: s.optional(s.lazy(() => optInStatusSchema)),
    messages: s.optional(s.array(s.lazy(() => availabilityZoneMessageSchema))),
    regionName: s.optional(s.string()),
    zoneName: s.optional(s.string()),
    zoneId: s.optional(s.string()),
    groupName: s.optional(s.string()),
    networkBorderGroup: s.optional(s.string()),
    zoneType: s.optional(s.string()),
    parentZoneName: s.optional(s.string()),
    parentZoneId: s.optional(s.string()),
    groupLongName: s.optional(s.string()),
    geography: s.optional(s.array(s.lazy(() => availabilityZoneGeographySchema))),
    subGeography: s.optional(s.array(s.lazy(() => availabilityZoneSubGeographySchema))),
    state: s.optional(s.lazy(() => stateAvailabilityZoneSchema)),
    _keysMap: {
      optInStatus: "OptInStatus",
      messages: "Messages",
      regionName: "RegionName",
      zoneName: "ZoneName",
      zoneId: "ZoneId",
      groupName: "GroupName",
      networkBorderGroup: "NetworkBorderGroup",
      zoneType: "ZoneType",
      parentZoneName: "ParentZoneName",
      parentZoneId: "ParentZoneId",
      groupLongName: "GroupLongName",
      geography: "Geography",
      subGeography: "SubGeography",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
