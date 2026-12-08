import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamScopeExternalAuthorityConfigurationSchema,
  type IpamScopeExternalAuthorityConfiguration,
} from "./ipam-scope-external-authority-configuration.js";
import {
  ipamScopeTypeAmazonElasticComputeCloudIpamScopeApiSchema,
  type IpamScopeTypeAmazonElasticComputeCloudIpamScopeApi,
} from "./ipam-scope-type-amazon-elastic-compute-cloud-ipam-scope-api.js";
import {
  stateAmazonElasticComputeCloudIpamScopeApiSchema,
  type StateAmazonElasticComputeCloudIpamScopeApi,
} from "./state-amazon-elastic-compute-cloud-ipam-scope-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type IpamScope = {
  /** The Amazon Web Services account ID of the owner of the scope. */
  ownerId?: string;
  /** The ID of the scope. */
  ipamScopeId?: string;
  /** The Amazon Resource Name (ARN) of the scope. */
  ipamScopeArn?: string;
  /** The ARN of the IPAM. */
  ipamArn?: string;
  /** The Amazon Web Services Region of the IPAM scope. */
  ipamRegion?: string;
  /** The type of the scope. */
  ipamScopeType?: IpamScopeTypeAmazonElasticComputeCloudIpamScopeApi;
  /** Defines if the scope is the default scope or not. */
  isDefault?: boolean;
  /** The description of the scope. */
  description?: string;
  /** The number of pools in the scope. */
  poolCount?: number;
  /** The state of the IPAM scope. */
  state?: StateAmazonElasticComputeCloudIpamScopeApi;
  /**
   * The key/value combination of a tag assigned to the resource. Use the tag key in the filter name
   * and the tag value as the filter value. For example, to find all resources that have a tag with
   * the key Owner and the value TeamA, specify tag:Owner for the filter name and TeamA for the
   * filter value.
   */
  tags?: Tag[];
  externalAuthorityConfiguration?: IpamScopeExternalAuthorityConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamScopeSchema: Schema<IpamScope> = s.object<IpamScope>(
  {
    ownerId: s.optional(s.string()),
    ipamScopeId: s.optional(s.string()),
    ipamScopeArn: s.optional(s.string()),
    ipamArn: s.optional(s.string()),
    ipamRegion: s.optional(s.string()),
    ipamScopeType: s.optional(s.lazy(() => ipamScopeTypeAmazonElasticComputeCloudIpamScopeApiSchema)),
    isDefault: s.optional(s.boolean()),
    description: s.optional(s.string()),
    poolCount: s.optional(s.int()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudIpamScopeApiSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    externalAuthorityConfiguration: s.optional(s.lazy(() => ipamScopeExternalAuthorityConfigurationSchema)),
    _keysMap: {
      ownerId: "OwnerId",
      ipamScopeId: "IpamScopeId",
      ipamScopeArn: "IpamScopeArn",
      ipamArn: "IpamArn",
      ipamRegion: "IpamRegion",
      ipamScopeType: "IpamScopeType",
      isDefault: "IsDefault",
      description: "Description",
      poolCount: "PoolCount",
      state: "State",
      tags: "Tags",
      externalAuthorityConfiguration: "ExternalAuthorityConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
