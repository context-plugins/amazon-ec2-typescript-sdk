import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkAclAssociationSchema, type NetworkAclAssociation } from "./network-acl-association.js";
import { networkAclEntrySchema, type NetworkAclEntry } from "./network-acl-entry.js";
import { tagSchema, type Tag } from "./tag.js";

export type NetworkAcl = {
  /** Any associations between the network ACL and your subnets */
  associations?: NetworkAclAssociation[];
  /** The entries (rules) in the network ACL. */
  entries?: NetworkAclEntry[];
  /** Indicates whether this is the default network ACL for the VPC. */
  isDefault?: boolean;
  /** The ID of the network ACL. */
  networkAclId?: string;
  /** Any tags assigned to the network ACL. */
  tags?: Tag[];
  /** The ID of the VPC for the network ACL. */
  vpcId?: string;
  /** The ID of the Amazon Web Services account that owns the network ACL. */
  ownerId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkAclSchema: Schema<NetworkAcl> = s.object<NetworkAcl>(
  {
    associations: s.optional(s.array(s.lazy(() => networkAclAssociationSchema))),
    entries: s.optional(s.array(s.lazy(() => networkAclEntrySchema))),
    isDefault: s.optional(s.boolean()),
    networkAclId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    vpcId: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    _keysMap: {
      associations: "Associations",
      entries: "Entries",
      isDefault: "IsDefault",
      networkAclId: "NetworkAclId",
      tags: "Tags",
      vpcId: "VpcId",
      ownerId: "OwnerId",
    },
  },
  { additionalProperties: s.json() },
);
