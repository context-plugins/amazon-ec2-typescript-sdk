import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addIpamOperatingRegionSchema, type AddIpamOperatingRegion } from "./add-ipam-operating-region.js";
import { meteredAccountSchema, type MeteredAccount } from "./metered-account.js";
import {
  removeIpamOperatingRegionSchema,
  type RemoveIpamOperatingRegion,
} from "./remove-ipam-operating-region.js";
import { tierSchema, type Tier } from "./tier.js";

export type ActionModifyIpamRequest = {
  /** @default "ModifyIpam" */
  action?: "ModifyIpam";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM you want to modify. */
  ipamId: string;
  /** The description of the IPAM you want to modify. */
  description?: string;
  /**
   * Choose the operating Regions for the IPAM. Operating Regions are Amazon Web Services Regions
   * where the IPAM is allowed to manage IP address CIDRs. IPAM only discovers and monitors
   * resources in the Amazon Web Services Regions you select as operating Regions. For more
   * information about operating Regions, see Create an IPAM in the Amazon VPC IPAM User Guide.
   */
  addOperatingRegions?: AddIpamOperatingRegion[];
  /** The operating Regions to remove. */
  removeOperatingRegions?: RemoveIpamOperatingRegion[];
  /**
   * IPAM is offered in a Free Tier and an Advanced Tier. For more information about the features
   * available in each tier and the costs associated with the tiers, see Amazon VPC pricing > IPAM
   * tab.
   */
  tier?: Tier;
  /**
   * Enable this option to use your own GUA ranges as private IPv6 addresses. This option is
   * disabled by default.
   */
  enablePrivateGua?: boolean;
  /**
   * A metered account is an Amazon Web Services account that is charged for active IP addresses
   * managed in IPAM. For more information, see Enable cost distribution in the Amazon VPC IPAM User
   * Guide. Possible values: ipam-owner (default): The Amazon Web Services account which owns the
   * IPAM is charged for all active IP addresses managed in IPAM. resource-owner: The Amazon Web
   * Services account that owns the IP address is charged for the active IP address.
   */
  meteredAccount?: MeteredAccount;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyIpamRequestSchema: Schema<ActionModifyIpamRequest> =
  s.object<ActionModifyIpamRequest>(
    {
      action: s.defaulted(s.literal("ModifyIpam"), "ModifyIpam"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamId: s.string(),
      description: s.optional(s.string()),
      addOperatingRegions: s.optional(s.array(s.lazy(() => addIpamOperatingRegionSchema))),
      removeOperatingRegions: s.optional(s.array(s.lazy(() => removeIpamOperatingRegionSchema))),
      tier: s.optional(s.lazy(() => tierSchema)),
      enablePrivateGua: s.optional(s.boolean()),
      meteredAccount: s.optional(s.lazy(() => meteredAccountSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamId: "IpamId",
        description: "Description",
        addOperatingRegions: "AddOperatingRegions",
        removeOperatingRegions: "RemoveOperatingRegions",
        tier: "Tier",
        enablePrivateGua: "EnablePrivateGua",
        meteredAccount: "MeteredAccount",
      },
    },
    { additionalProperties: s.json() },
  );
