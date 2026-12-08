import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudManagedPrefixListApiSchema,
  type StateAmazonElasticComputeCloudManagedPrefixListApi,
} from "./state-amazon-elastic-compute-cloud-managed-prefix-list-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type ManagedPrefixList = {
  /** The ID of the prefix list. */
  prefixListId?: string;
  /** The IP address version. */
  addressFamily?: string;
  /** The current state of the prefix list. */
  state?: StateAmazonElasticComputeCloudManagedPrefixListApi;
  /** The state message. */
  stateMessage?: string;
  /** The Amazon Resource Name (ARN) for the prefix list. */
  prefixListArn?: string;
  /** The name of the prefix list. */
  prefixListName?: string;
  /** The maximum number of entries for the prefix list. */
  maxEntries?: number;
  /** The version of the prefix list. */
  version?: number;
  /** The tags for the prefix list. */
  tags?: Tag[];
  /** The ID of the owner of the prefix list. */
  ownerId?: string;
  /**
   * The ID of the IPAM prefix list resolver target associated with this managed prefix list. When
   * set, this prefix list becomes an IPAM managed prefix list. An IPAM-managed prefix list is a
   * customer-managed prefix list that has been associated with an IPAM prefix list resolver target.
   * When a prefix list becomes IPAM managed, its CIDRs are automatically synchronized based on the
   * IPAM prefix list resolver's CIDR selection rules, and direct CIDR modifications are restricted.
   */
  ipamPrefixListResolverTargetId?: string;
  /**
   * Indicates whether synchronization with an IPAM prefix list resolver is enabled for this managed
   * prefix list. When enabled, the prefix list CIDRs are automatically updated based on the
   * resolver's CIDR selection rules.
   */
  ipamPrefixListResolverSyncEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedPrefixListSchema: Schema<ManagedPrefixList> = s.object<ManagedPrefixList>(
  {
    prefixListId: s.optional(s.string()),
    addressFamily: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudManagedPrefixListApiSchema)),
    stateMessage: s.optional(s.string()),
    prefixListArn: s.optional(s.string()),
    prefixListName: s.optional(s.string()),
    maxEntries: s.optional(s.int()),
    version: s.optional(s.int()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    ownerId: s.optional(s.string()),
    ipamPrefixListResolverTargetId: s.optional(s.string()),
    ipamPrefixListResolverSyncEnabled: s.optional(s.boolean()),
    _keysMap: {
      prefixListId: "PrefixListId",
      addressFamily: "AddressFamily",
      state: "State",
      stateMessage: "StateMessage",
      prefixListArn: "PrefixListArn",
      prefixListName: "PrefixListName",
      maxEntries: "MaxEntries",
      version: "Version",
      tags: "Tags",
      ownerId: "OwnerId",
      ipamPrefixListResolverTargetId: "IpamPrefixListResolverTargetId",
      ipamPrefixListResolverSyncEnabled: "IpamPrefixListResolverSyncEnabled",
    },
  },
  { additionalProperties: s.json() },
);
