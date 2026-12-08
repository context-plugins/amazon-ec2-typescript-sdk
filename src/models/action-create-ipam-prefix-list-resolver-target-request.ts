import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateIpamPrefixListResolverTargetRequest = {
  /** @default "CreateIpamPrefixListResolverTarget" */
  action?: "CreateIpamPrefixListResolverTarget";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The ID of the IPAM prefix list resolver that will manage the synchronization of CIDRs to the
   * target prefix list.
   */
  ipamPrefixListResolverId: string;
  /**
   * The ID of the managed prefix list that will be synchronized with CIDRs selected by the IPAM
   * prefix list resolver. This prefix list becomes an IPAM managed prefix list. An IPAM-managed
   * prefix list is a customer-managed prefix list that has been associated with an IPAM prefix list
   * resolver target. When a prefix list becomes IPAM managed, its CIDRs are automatically
   * synchronized based on the IPAM prefix list resolver's CIDR selection rules, and direct CIDR
   * modifications are restricted.
   */
  prefixListId: string;
  /**
   * The Amazon Web Services Region where the prefix list is located. This is required when
   * referencing a prefix list in a different Region.
   */
  prefixListRegion: string;
  /**
   * The specific version of the prefix list to target. If not specified, the resolver will target
   * the latest version.
   */
  desiredVersion?: number;
  /**
   * Indicates whether the resolver target should automatically track the latest version of the
   * prefix list. When enabled, the target will always synchronize with the most current version of
   * the prefix list. Choose this for automatic updates when you want your prefix lists to stay
   * current with infrastructure changes without manual intervention.
   */
  trackLatestVersion: boolean;
  /**
   * The tags to apply to the IPAM prefix list resolver target during creation. Tags help you
   * organize and manage your Amazon Web Services resources.
   */
  tagSpecifications?: TagSpecification[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateIpamPrefixListResolverTargetRequestSchema: Schema<ActionCreateIpamPrefixListResolverTargetRequest> =
  s.object<ActionCreateIpamPrefixListResolverTargetRequest>(
    {
      action: s.defaulted(
        s.literal("CreateIpamPrefixListResolverTarget"),
        "CreateIpamPrefixListResolverTarget",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPrefixListResolverId: s.string(),
      prefixListId: s.string(),
      prefixListRegion: s.string(),
      desiredVersion: s.optional(s.int()),
      trackLatestVersion: s.boolean(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPrefixListResolverId: "IpamPrefixListResolverId",
        prefixListId: "PrefixListId",
        prefixListRegion: "PrefixListRegion",
        desiredVersion: "DesiredVersion",
        trackLatestVersion: "TrackLatestVersion",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
