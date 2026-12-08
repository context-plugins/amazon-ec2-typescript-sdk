import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamOperatingRegionSchema, type IpamOperatingRegion } from "./ipam-operating-region.js";
import {
  ipamOrganizationalUnitExclusionSchema,
  type IpamOrganizationalUnitExclusion,
} from "./ipam-organizational-unit-exclusion.js";
import {
  stateIpamResourceDiscoverySchema,
  type StateIpamResourceDiscovery,
} from "./state-ipam-resource-discovery.js";
import { tagSchema, type Tag } from "./tag.js";

export type IpamResourceDiscovery = {
  /** The ID of the owner. */
  ownerId?: string;
  /** The resource discovery ID. */
  ipamResourceDiscoveryId?: string;
  /** The resource discovery Amazon Resource Name (ARN). */
  ipamResourceDiscoveryArn?: string;
  /** The resource discovery Region. */
  ipamResourceDiscoveryRegion?: string;
  /** The resource discovery description. */
  description?: string;
  /**
   * The operating Regions for the resource discovery. Operating Regions are Amazon Web Services
   * Regions where the IPAM is allowed to manage IP address CIDRs. IPAM only discovers and monitors
   * resources in the Amazon Web Services Regions you select as operating Regions.
   */
  operatingRegions?: IpamOperatingRegion[];
  /**
   * Defines if the resource discovery is the default. The default resource discovery is the
   * resource discovery automatically created when you create an IPAM.
   */
  isDefault?: boolean;
  /**
   * The lifecycle state of the resource discovery. create-in-progress - Resource discovery is being
   * created. create-complete - Resource discovery creation is complete. create-failed - Resource
   * discovery creation has failed. modify-in-progress - Resource discovery is being modified.
   * modify-complete - Resource discovery modification is complete. modify-failed - Resource
   * discovery modification has failed. delete-in-progress - Resource discovery is being deleted.
   * delete-complete - Resource discovery deletion is complete. delete-failed - Resource discovery
   * deletion has failed. isolate-in-progress - Ama
   */
  state?: StateIpamResourceDiscovery;
  /**
   * A tag is a label that you assign to an Amazon Web Services resource. Each tag consists of a key
   * and an optional value. You can use tags to search and filter your resources or track your
   * Amazon Web Services costs.
   */
  tags?: Tag[];
  /**
   * If your IPAM is integrated with Amazon Web Services Organizations and you add an organizational
   * unit (OU) exclusion, IPAM will not manage the IP addresses in accounts in that OU exclusion.
   */
  organizationalUnitExclusions?: IpamOrganizationalUnitExclusion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamResourceDiscoverySchema: Schema<IpamResourceDiscovery> = s.object<IpamResourceDiscovery>(
  {
    ownerId: s.optional(s.string()),
    ipamResourceDiscoveryId: s.optional(s.string()),
    ipamResourceDiscoveryArn: s.optional(s.string()),
    ipamResourceDiscoveryRegion: s.optional(s.string()),
    description: s.optional(s.string()),
    operatingRegions: s.optional(s.array(s.lazy(() => ipamOperatingRegionSchema))),
    isDefault: s.optional(s.boolean()),
    state: s.optional(s.lazy(() => stateIpamResourceDiscoverySchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    organizationalUnitExclusions: s.optional(s.array(s.lazy(() => ipamOrganizationalUnitExclusionSchema))),
    _keysMap: {
      ownerId: "OwnerId",
      ipamResourceDiscoveryId: "IpamResourceDiscoveryId",
      ipamResourceDiscoveryArn: "IpamResourceDiscoveryArn",
      ipamResourceDiscoveryRegion: "IpamResourceDiscoveryRegion",
      description: "Description",
      operatingRegions: "OperatingRegions",
      isDefault: "IsDefault",
      state: "State",
      tags: "Tags",
      organizationalUnitExclusions: "OrganizationalUnitExclusions",
    },
  },
  { additionalProperties: s.json() },
);
