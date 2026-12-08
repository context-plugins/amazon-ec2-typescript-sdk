import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addIpamOperatingRegionSchema, type AddIpamOperatingRegion } from "./add-ipam-operating-region.js";
import {
  addIpamOrganizationalUnitExclusionSchema,
  type AddIpamOrganizationalUnitExclusion,
} from "./add-ipam-organizational-unit-exclusion.js";
import {
  removeIpamOperatingRegionSchema,
  type RemoveIpamOperatingRegion,
} from "./remove-ipam-operating-region.js";
import {
  removeIpamOrganizationalUnitExclusionSchema,
  type RemoveIpamOrganizationalUnitExclusion,
} from "./remove-ipam-organizational-unit-exclusion.js";

export type ActionModifyIpamResourceDiscoveryRequest = {
  /** @default "ModifyIpamResourceDiscovery" */
  action?: "ModifyIpamResourceDiscovery";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** A resource discovery ID. */
  ipamResourceDiscoveryId: string;
  /** A resource discovery description. */
  description?: string;
  /**
   * Add operating Regions to the resource discovery. Operating Regions are Amazon Web Services
   * Regions where the IPAM is allowed to manage IP address CIDRs. IPAM only discovers and monitors
   * resources in the Amazon Web Services Regions you select as operating Regions.
   */
  addOperatingRegions?: AddIpamOperatingRegion[];
  /** Remove operating Regions. */
  removeOperatingRegions?: RemoveIpamOperatingRegion[];
  /**
   * Add an Organizational Unit (OU) exclusion to your IPAM. If your IPAM is integrated with Amazon
   * Web Services Organizations and you add an organizational unit (OU) exclusion, IPAM will not
   * manage the IP addresses in accounts in that OU exclusion. There is a limit on the number of
   * exclusions you can create. For more information, see Quotas for your IPAM in the Amazon VPC
   * IPAM User Guide. The resulting set of exclusions must not result in "overlap", meaning two or
   * more OU exclusions must not exclude the same OU. For more information and examples, see the
   * Amazon Web Services CLI request process in
   */
  addOrganizationalUnitExclusions?: AddIpamOrganizationalUnitExclusion[];
  /**
   * Remove an Organizational Unit (OU) exclusion to your IPAM. If your IPAM is integrated with
   * Amazon Web Services Organizations and you add an organizational unit (OU) exclusion, IPAM will
   * not manage the IP addresses in accounts in that OU exclusion. There is a limit on the number of
   * exclusions you can create. For more information, see Quotas for your IPAM in the Amazon VPC
   * IPAM User Guide. The resulting set of exclusions must not result in "overlap", meaning two or
   * more OU exclusions must not exclude the same OU. For more information and examples, see the
   * Amazon Web Services CLI request process
   */
  removeOrganizationalUnitExclusions?: RemoveIpamOrganizationalUnitExclusion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyIpamResourceDiscoveryRequestSchema: Schema<ActionModifyIpamResourceDiscoveryRequest> =
  s.object<ActionModifyIpamResourceDiscoveryRequest>(
    {
      action: s.defaulted(s.literal("ModifyIpamResourceDiscovery"), "ModifyIpamResourceDiscovery"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamResourceDiscoveryId: s.string(),
      description: s.optional(s.string()),
      addOperatingRegions: s.optional(s.array(s.lazy(() => addIpamOperatingRegionSchema))),
      removeOperatingRegions: s.optional(s.array(s.lazy(() => removeIpamOperatingRegionSchema))),
      addOrganizationalUnitExclusions: s.optional(
        s.array(s.lazy(() => addIpamOrganizationalUnitExclusionSchema)),
      ),
      removeOrganizationalUnitExclusions: s.optional(
        s.array(s.lazy(() => removeIpamOrganizationalUnitExclusionSchema)),
      ),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamResourceDiscoveryId: "IpamResourceDiscoveryId",
        description: "Description",
        addOperatingRegions: "AddOperatingRegions",
        removeOperatingRegions: "RemoveOperatingRegions",
        addOrganizationalUnitExclusions: "AddOrganizationalUnitExclusions",
        removeOrganizationalUnitExclusions: "RemoveOrganizationalUnitExclusions",
      },
    },
    { additionalProperties: s.json() },
  );
