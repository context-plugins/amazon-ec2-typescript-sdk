import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressFamilyIpamPrefixListResolverSchema,
  type AddressFamilyIpamPrefixListResolver,
} from "./address-family-ipam-prefix-list-resolver.js";
import {
  lastVersionCreationStatusSchema,
  type LastVersionCreationStatus,
} from "./last-version-creation-status.js";
import {
  stateAmazonElasticComputeCloudIpamPrefixListResolverApiSchema,
  type StateAmazonElasticComputeCloudIpamPrefixListResolverApi,
} from "./state-amazon-elastic-compute-cloud-ipam-prefix-list-resolver-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type IpamPrefixListResolver = {
  /** The ID of the Amazon Web Services account that owns the IPAM prefix list resolver. */
  ownerId?: string;
  /** The ID of the IPAM prefix list resolver. */
  ipamPrefixListResolverId?: string;
  /** The Amazon Resource Name (ARN) of the IPAM prefix list resolver. */
  ipamPrefixListResolverArn?: string;
  /** The Amazon Resource Name (ARN) of the IPAM associated with this resolver. */
  ipamArn?: string;
  /** The Amazon Web Services Region where the associated IPAM is located. */
  ipamRegion?: string;
  /** The description of the IPAM prefix list resolver. */
  description?: string;
  /** The address family (IPv4 or IPv6) for the IPAM prefix list resolver. */
  addressFamily?: AddressFamilyIpamPrefixListResolver;
  /**
   * The current state of the IPAM prefix list resolver. Valid values include create-in-progress,
   * create-complete, create-failed, modify-in-progress, modify-complete, modify-failed,
   * delete-in-progress, delete-complete, and delete-failed.
   */
  state?: StateAmazonElasticComputeCloudIpamPrefixListResolverApi;
  /** The tags assigned to the IPAM prefix list resolver. */
  tags?: Tag[];
  /**
   * The status for the last time a version was created. Each version is a snapshot of what CIDRs
   * matched your rules at that moment in time. The version number increments every time the CIDR
   * list changes due to infrastructure changes.
   */
  lastVersionCreationStatus?: LastVersionCreationStatus;
  /**
   * The status message for the last time a version was created. Each version is a snapshot of what
   * CIDRs matched your rules at that moment in time. The version number increments every time the
   * CIDR list changes due to infrastructure changes.
   */
  lastVersionCreationStatusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPrefixListResolverSchema: Schema<IpamPrefixListResolver> = s.object<IpamPrefixListResolver>(
  {
    ownerId: s.optional(s.string()),
    ipamPrefixListResolverId: s.optional(s.string()),
    ipamPrefixListResolverArn: s.optional(s.string()),
    ipamArn: s.optional(s.string()),
    ipamRegion: s.optional(s.string()),
    description: s.optional(s.string()),
    addressFamily: s.optional(s.lazy(() => addressFamilyIpamPrefixListResolverSchema)),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudIpamPrefixListResolverApiSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    lastVersionCreationStatus: s.optional(s.lazy(() => lastVersionCreationStatusSchema)),
    lastVersionCreationStatusMessage: s.optional(s.string()),
    _keysMap: {
      ownerId: "OwnerId",
      ipamPrefixListResolverId: "IpamPrefixListResolverId",
      ipamPrefixListResolverArn: "IpamPrefixListResolverArn",
      ipamArn: "IpamArn",
      ipamRegion: "IpamRegion",
      description: "Description",
      addressFamily: "AddressFamily",
      state: "State",
      tags: "Tags",
      lastVersionCreationStatus: "LastVersionCreationStatus",
      lastVersionCreationStatusMessage: "LastVersionCreationStatusMessage",
    },
  },
  { additionalProperties: s.json() },
);
