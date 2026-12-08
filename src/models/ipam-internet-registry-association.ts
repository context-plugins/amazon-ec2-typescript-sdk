import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rirIpamInternetRegistryAssociationSchema,
  type RirIpamInternetRegistryAssociation,
} from "./rir-ipam-internet-registry-association.js";
import {
  stateAmazonElasticComputeCloudIpamInternetRegistryAssociationApiSchema,
  type StateAmazonElasticComputeCloudIpamInternetRegistryAssociationApi,
} from "./state-amazon-elastic-compute-cloud-ipam-internet-registry-association-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type IpamInternetRegistryAssociation = {
  /** The ID of the Amazon Web Services account that owns the internet registry association. */
  ownerId?: string;
  /** The ID of the internet registry association. */
  ipamInternetRegistryAssociationId?: string;
  /** The Amazon Resource Name (ARN) of the internet registry association. */
  ipamInternetRegistryAssociationArn?: string;
  /** The ID of the associated IPAM. */
  ipamId?: string;
  /** The Amazon Web Services Region of the IPAM. */
  ipamRegion?: string;
  /**
   * The Regional Internet Registry. Possible values: ripe - RIPE NCC (Europe, the Middle East, and
   * Central Asia). apnic - APNIC (Asia Pacific). arin - ARIN (North America). lacnic - LACNIC
   * (Latin America and the Caribbean).
   */
  rir?: RirIpamInternetRegistryAssociation;
  /** The organization handle at the internet registry. */
  organizationHandle?: string;
  /** The description of the internet registry association. */
  description?: string;
  /**
   * The state of the internet registry association. Valid values: pending-activation |
   * pending-enable | create-in-progress | create-failed | enable-in-progress | enable-complete |
   * enable-failed | delete-in-progress | delete-complete | delete-failed.
   */
  state?: StateAmazonElasticComputeCloudIpamInternetRegistryAssociationApi;
  /**
   * A message describing the current state of the internet registry association, including
   * additional details such as the reason for a failure.
   */
  stateMessage?: string;
  /**
   * The XML content for the child request to be submitted to the internet registry to complete the
   * BPKI setup.
   */
  childRequestXml?: string;
  /** The tags assigned to the internet registry association. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamInternetRegistryAssociationSchema: Schema<IpamInternetRegistryAssociation> =
  s.object<IpamInternetRegistryAssociation>(
    {
      ownerId: s.optional(s.string()),
      ipamInternetRegistryAssociationId: s.optional(s.string()),
      ipamInternetRegistryAssociationArn: s.optional(s.string()),
      ipamId: s.optional(s.string()),
      ipamRegion: s.optional(s.string()),
      rir: s.optional(s.lazy(() => rirIpamInternetRegistryAssociationSchema)),
      organizationHandle: s.optional(s.string()),
      description: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudIpamInternetRegistryAssociationApiSchema)),
      stateMessage: s.optional(s.string()),
      childRequestXml: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        ownerId: "OwnerId",
        ipamInternetRegistryAssociationId: "IpamInternetRegistryAssociationId",
        ipamInternetRegistryAssociationArn: "IpamInternetRegistryAssociationArn",
        ipamId: "IpamId",
        ipamRegion: "IpamRegion",
        rir: "Rir",
        organizationHandle: "OrganizationHandle",
        description: "Description",
        state: "State",
        stateMessage: "StateMessage",
        childRequestXml: "ChildRequestXml",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
