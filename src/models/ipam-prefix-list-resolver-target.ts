import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudIpamPrefixListResolverTargetApiSchema,
  type StateAmazonElasticComputeCloudIpamPrefixListResolverTargetApi,
} from "./state-amazon-elastic-compute-cloud-ipam-prefix-list-resolver-target-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type IpamPrefixListResolverTarget = {
  /** The ID of the IPAM prefix list resolver target. */
  ipamPrefixListResolverTargetId?: string;
  /** The Amazon Resource Name (ARN) of the IPAM prefix list resolver target. */
  ipamPrefixListResolverTargetArn?: string;
  /** The ID of the IPAM prefix list resolver associated with this target. */
  ipamPrefixListResolverId?: string;
  /** The ID of the Amazon Web Services account that owns the IPAM prefix list resolver target. */
  ownerId?: string;
  /** The ID of the managed prefix list associated with this target. */
  prefixListId?: string;
  /**
   * The Amazon Web Services Region where the prefix list associated with this target is located.
   */
  prefixListRegion?: string;
  /** The desired version of the prefix list that this target should synchronize with. */
  desiredVersion?: number;
  /** The version of the prefix list that was last successfully synchronized by this target. */
  lastSyncedVersion?: number;
  /** Indicates whether this target automatically tracks the latest version of the prefix list. */
  trackLatestVersion?: boolean;
  /**
   * A message describing the current state of the IPAM prefix list resolver target, including any
   * error information.
   */
  stateMessage?: string;
  /**
   * The current state of the IPAM prefix list resolver target. Valid values include
   * create-in-progress, create-complete, create-failed, modify-in-progress, modify-complete,
   * modify-failed, delete-in-progress, delete-complete, and delete-failed.
   */
  state?: StateAmazonElasticComputeCloudIpamPrefixListResolverTargetApi;
  /** The tags assigned to the IPAM prefix list resolver target. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPrefixListResolverTargetSchema: Schema<IpamPrefixListResolverTarget> =
  s.object<IpamPrefixListResolverTarget>(
    {
      ipamPrefixListResolverTargetId: s.optional(s.string()),
      ipamPrefixListResolverTargetArn: s.optional(s.string()),
      ipamPrefixListResolverId: s.optional(s.string()),
      ownerId: s.optional(s.string()),
      prefixListId: s.optional(s.string()),
      prefixListRegion: s.optional(s.string()),
      desiredVersion: s.optional(s.int()),
      lastSyncedVersion: s.optional(s.int()),
      trackLatestVersion: s.optional(s.boolean()),
      stateMessage: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudIpamPrefixListResolverTargetApiSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        ipamPrefixListResolverTargetId: "IpamPrefixListResolverTargetId",
        ipamPrefixListResolverTargetArn: "IpamPrefixListResolverTargetArn",
        ipamPrefixListResolverId: "IpamPrefixListResolverId",
        ownerId: "OwnerId",
        prefixListId: "PrefixListId",
        prefixListRegion: "PrefixListRegion",
        desiredVersion: "DesiredVersion",
        lastSyncedVersion: "LastSyncedVersion",
        trackLatestVersion: "TrackLatestVersion",
        stateMessage: "StateMessage",
        state: "State",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
