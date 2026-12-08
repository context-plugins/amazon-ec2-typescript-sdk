import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamOperatingRegionSchema, type IpamOperatingRegion } from "./ipam-operating-region.js";
import { meteredAccountSchema, type MeteredAccount } from "./metered-account.js";
import {
  stateAmazonElasticComputeCloudIpamApiSchema,
  type StateAmazonElasticComputeCloudIpamApi,
} from "./state-amazon-elastic-compute-cloud-ipam-api.js";
import { tagSchema, type Tag } from "./tag.js";
import { tierSchema, type Tier } from "./tier.js";

export type Ipam = {
  /** The Amazon Web Services account ID of the owner of the IPAM. */
  ownerId?: string;
  /** The ID of the IPAM. */
  ipamId?: string;
  /** The Amazon Resource Name (ARN) of the IPAM. */
  ipamArn?: string;
  /** The Amazon Web Services Region of the IPAM. */
  ipamRegion?: string;
  /** The ID of the IPAM's default public scope. */
  publicDefaultScopeId?: string;
  /** The ID of the IPAM's default private scope. */
  privateDefaultScopeId?: string;
  /**
   * The number of scopes in the IPAM. The scope quota is 5. For more information on quotas, see
   * Quotas in IPAM in the Amazon VPC IPAM User Guide.
   */
  scopeCount?: number;
  /** The description for the IPAM. */
  description?: string;
  /**
   * The operating Regions for an IPAM. Operating Regions are Amazon Web Services Regions where the
   * IPAM is allowed to manage IP address CIDRs. IPAM only discovers and monitors resources in the
   * Amazon Web Services Regions you select as operating Regions. For more information about
   * operating Regions, see Create an IPAM in the Amazon VPC IPAM User Guide.
   */
  operatingRegions?: IpamOperatingRegion[];
  /** The state of the IPAM. */
  state?: StateAmazonElasticComputeCloudIpamApi;
  /**
   * The key/value combination of a tag assigned to the resource. Use the tag key in the filter name
   * and the tag value as the filter value. For example, to find all resources that have a tag with
   * the key Owner and the value TeamA, specify tag:Owner for the filter name and TeamA for the
   * filter value.
   */
  tags?: Tag[];
  /** The IPAM's default resource discovery ID. */
  defaultResourceDiscoveryId?: string;
  /** The IPAM's default resource discovery association ID. */
  defaultResourceDiscoveryAssociationId?: string;
  /** The IPAM's resource discovery association count. */
  resourceDiscoveryAssociationCount?: number;
  /** The state message. */
  stateMessage?: string;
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

export const ipamSchema: Schema<Ipam> = s.object<Ipam>(
  {
    ownerId: s.optional(s.string()),
    ipamId: s.optional(s.string()),
    ipamArn: s.optional(s.string()),
    ipamRegion: s.optional(s.string()),
    publicDefaultScopeId: s.optional(s.string()),
    privateDefaultScopeId: s.optional(s.string()),
    scopeCount: s.optional(s.int()),
    description: s.optional(s.string()),
    operatingRegions: s.optional(s.array(s.lazy(() => ipamOperatingRegionSchema))),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudIpamApiSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    defaultResourceDiscoveryId: s.optional(s.string()),
    defaultResourceDiscoveryAssociationId: s.optional(s.string()),
    resourceDiscoveryAssociationCount: s.optional(s.int()),
    stateMessage: s.optional(s.string()),
    tier: s.optional(s.lazy(() => tierSchema)),
    enablePrivateGua: s.optional(s.boolean()),
    meteredAccount: s.optional(s.lazy(() => meteredAccountSchema)),
    _keysMap: {
      ownerId: "OwnerId",
      ipamId: "IpamId",
      ipamArn: "IpamArn",
      ipamRegion: "IpamRegion",
      publicDefaultScopeId: "PublicDefaultScopeId",
      privateDefaultScopeId: "PrivateDefaultScopeId",
      scopeCount: "ScopeCount",
      description: "Description",
      operatingRegions: "OperatingRegions",
      state: "State",
      tags: "Tags",
      defaultResourceDiscoveryId: "DefaultResourceDiscoveryId",
      defaultResourceDiscoveryAssociationId: "DefaultResourceDiscoveryAssociationId",
      resourceDiscoveryAssociationCount: "ResourceDiscoveryAssociationCount",
      stateMessage: "StateMessage",
      tier: "Tier",
      enablePrivateGua: "EnablePrivateGua",
      meteredAccount: "MeteredAccount",
    },
  },
  { additionalProperties: s.json() },
);
