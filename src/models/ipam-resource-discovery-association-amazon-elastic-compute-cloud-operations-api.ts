import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceDiscoveryStatusSchema, type ResourceDiscoveryStatus } from "./resource-discovery-status.js";
import {
  stateIpamResourceDiscoveryAssociationSchema,
  type StateIpamResourceDiscoveryAssociation,
} from "./state-ipam-resource-discovery-association.js";
import { tagSchema, type Tag } from "./tag.js";

export type IpamResourceDiscoveryAssociationAmazonElasticComputeCloudOperationsApi = {
  /** The Amazon Web Services account ID of the resource discovery owner. */
  ownerId?: string;
  /** The resource discovery association ID. */
  ipamResourceDiscoveryAssociationId?: string;
  /** The resource discovery association Amazon Resource Name (ARN). */
  ipamResourceDiscoveryAssociationArn?: string;
  /** The resource discovery ID. */
  ipamResourceDiscoveryId?: string;
  /** The IPAM ID. */
  ipamId?: string;
  /** The IPAM ARN. */
  ipamArn?: string;
  /** The IPAM home Region. */
  ipamRegion?: string;
  /**
   * Defines if the resource discovery is the default. When you create an IPAM, a default resource
   * discovery is created for your IPAM and it's associated with your IPAM.
   */
  isDefault?: boolean;
  /**
   * The resource discovery status. active - Connection or permissions required to read the results
   * of the resource discovery are intact. not-found - Connection or permissions required to read
   * the results of the resource discovery are broken. This may happen if the owner of the resource
   * discovery stopped sharing it or deleted the resource discovery. Verify the resource discovery
   * still exists and the Amazon Web Services RAM resource share is still intact.
   */
  resourceDiscoveryStatus?: ResourceDiscoveryStatus;
  /**
   * The lifecycle state of the association when you associate or disassociate a resource discovery.
   * associate-in-progress - Resource discovery is being associated. associate-complete - Resource
   * discovery association is complete. associate-failed - Resource discovery association has
   * failed. disassociate-in-progress - Resource discovery is being disassociated.
   * disassociate-complete - Resource discovery disassociation is complete. disassociate-failed -
   * Resource discovery disassociation has failed. isolate-in-progress - Amazon Web Services account
   * that created the resource discovery association has be
   */
  state?: StateIpamResourceDiscoveryAssociation;
  /**
   * A tag is a label that you assign to an Amazon Web Services resource. Each tag consists of a key
   * and an optional value. You can use tags to search and filter your resources or track your
   * Amazon Web Services costs.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamResourceDiscoveryAssociationAmazonElasticComputeCloudOperationsApiSchema: Schema<IpamResourceDiscoveryAssociationAmazonElasticComputeCloudOperationsApi> =
  s.object<IpamResourceDiscoveryAssociationAmazonElasticComputeCloudOperationsApi>(
    {
      ownerId: s.optional(s.string()),
      ipamResourceDiscoveryAssociationId: s.optional(s.string()),
      ipamResourceDiscoveryAssociationArn: s.optional(s.string()),
      ipamResourceDiscoveryId: s.optional(s.string()),
      ipamId: s.optional(s.string()),
      ipamArn: s.optional(s.string()),
      ipamRegion: s.optional(s.string()),
      isDefault: s.optional(s.boolean()),
      resourceDiscoveryStatus: s.optional(s.lazy(() => resourceDiscoveryStatusSchema)),
      state: s.optional(s.lazy(() => stateIpamResourceDiscoveryAssociationSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        ownerId: "OwnerId",
        ipamResourceDiscoveryAssociationId: "IpamResourceDiscoveryAssociationId",
        ipamResourceDiscoveryAssociationArn: "IpamResourceDiscoveryAssociationArn",
        ipamResourceDiscoveryId: "IpamResourceDiscoveryId",
        ipamId: "IpamId",
        ipamArn: "IpamArn",
        ipamRegion: "IpamRegion",
        isDefault: "IsDefault",
        resourceDiscoveryStatus: "ResourceDiscoveryStatus",
        state: "State",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
