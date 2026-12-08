import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addIpamOperatingRegionSchema, type AddIpamOperatingRegion } from "./add-ipam-operating-region.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateIpamResourceDiscoveryRequest = {
  /** @default "CreateIpamResourceDiscovery" */
  action?: "CreateIpamResourceDiscovery";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** A description for the IPAM resource discovery. */
  description?: string;
  /**
   * Operating Regions for the IPAM resource discovery. Operating Regions are Amazon Web Services
   * Regions where the IPAM is allowed to manage IP address CIDRs. IPAM only discovers and monitors
   * resources in the Amazon Web Services Regions you select as operating Regions.
   */
  operatingRegions?: AddIpamOperatingRegion[];
  /** Tag specifications for the IPAM resource discovery. */
  tagSpecifications?: TagSpecification[];
  /** A client token for the IPAM resource discovery. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateIpamResourceDiscoveryRequestSchema: Schema<ActionCreateIpamResourceDiscoveryRequest> =
  s.object<ActionCreateIpamResourceDiscoveryRequest>(
    {
      action: s.defaulted(s.literal("CreateIpamResourceDiscovery"), "CreateIpamResourceDiscovery"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      description: s.optional(s.string()),
      operatingRegions: s.optional(s.array(s.lazy(() => addIpamOperatingRegionSchema))),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        description: "Description",
        operatingRegions: "OperatingRegions",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
