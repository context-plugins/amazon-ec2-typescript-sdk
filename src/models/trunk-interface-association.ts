import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { interfaceProtocolSchema, type InterfaceProtocol } from "./interface-protocol.js";
import { tagSchema, type Tag } from "./tag.js";

export type TrunkInterfaceAssociation = {
  /** The ID of the association. */
  associationId?: string;
  /** The ID of the branch network interface. */
  branchInterfaceId?: string;
  /** The ID of the trunk network interface. */
  trunkInterfaceId?: string;
  /** The interface protocol. Valid values are VLAN and GRE. */
  interfaceProtocol?: InterfaceProtocol;
  /** The ID of the VLAN when you use the VLAN protocol. */
  vlanId?: number;
  /** The application key when you use the GRE protocol. */
  greKey?: number;
  /** The tags for the trunk interface association. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trunkInterfaceAssociationSchema: Schema<TrunkInterfaceAssociation> =
  s.object<TrunkInterfaceAssociation>(
    {
      associationId: s.optional(s.string()),
      branchInterfaceId: s.optional(s.string()),
      trunkInterfaceId: s.optional(s.string()),
      interfaceProtocol: s.optional(s.lazy(() => interfaceProtocolSchema)),
      vlanId: s.optional(s.int()),
      greKey: s.optional(s.int()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        associationId: "AssociationId",
        branchInterfaceId: "BranchInterfaceId",
        trunkInterfaceId: "TrunkInterfaceId",
        interfaceProtocol: "InterfaceProtocol",
        vlanId: "VlanId",
        greKey: "GreKey",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
