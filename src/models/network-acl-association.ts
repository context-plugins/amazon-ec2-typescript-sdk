import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkAclAssociation = {
  /** The ID of the association between a network ACL and a subnet. */
  networkAclAssociationId?: string;
  /** The ID of the network ACL. */
  networkAclId?: string;
  /** The ID of the subnet. */
  subnetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkAclAssociationSchema: Schema<NetworkAclAssociation> = s.object<NetworkAclAssociation>(
  {
    networkAclAssociationId: s.optional(s.string()),
    networkAclId: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    _keysMap: {
      networkAclAssociationId: "NetworkAclAssociationId",
      networkAclId: "NetworkAclId",
      subnetId: "SubnetId",
    },
  },
  { additionalProperties: s.json() },
);
