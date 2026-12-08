import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addIpamOperatingRegionSchema, type AddIpamOperatingRegion } from "./add-ipam-operating-region.js";
import { meteredAccountSchema, type MeteredAccount } from "./metered-account.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import { tierSchema, type Tier } from "./tier.js";

export type ActionCreateIpamRequest = {
  /** @default "CreateIpam" */
  action?: "CreateIpam";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** A description for the IPAM. */
  description?: string;
  /**
   * The operating Regions for the IPAM. Operating Regions are Amazon Web Services Regions where the
   * IPAM is allowed to manage IP address CIDRs. IPAM only discovers and monitors resources in the
   * Amazon Web Services Regions you select as operating Regions. For more information about
   * operating Regions, see Create an IPAM in the Amazon VPC IPAM User Guide.
   */
  operatingRegions?: AddIpamOperatingRegion[];
  /**
   * The key/value combination of a tag assigned to the resource. Use the tag key in the filter name
   * and the tag value as the filter value. For example, to find all resources that have a tag with
   * the key Owner and the value TeamA, specify tag:Owner for the filter name and TeamA for the
   * filter value.
   */
  tagSpecifications?: TagSpecification[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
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

export const actionCreateIpamRequestSchema: Schema<ActionCreateIpamRequest> =
  s.object<ActionCreateIpamRequest>(
    {
      action: s.defaulted(s.literal("CreateIpam"), "CreateIpam"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      description: s.optional(s.string()),
      operatingRegions: s.optional(s.array(s.lazy(() => addIpamOperatingRegionSchema))),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.optional(s.string()),
      tier: s.optional(s.lazy(() => tierSchema)),
      enablePrivateGua: s.optional(s.boolean()),
      meteredAccount: s.optional(s.lazy(() => meteredAccountSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        description: "Description",
        operatingRegions: "OperatingRegions",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
        tier: "Tier",
        enablePrivateGua: "EnablePrivateGua",
        meteredAccount: "MeteredAccount",
      },
    },
    { additionalProperties: s.json() },
  );
