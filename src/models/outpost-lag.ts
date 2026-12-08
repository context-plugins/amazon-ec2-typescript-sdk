import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type OutpostLag = {
  /** The Amazon Resource Number (ARN) of the Outpost LAG. */
  outpostArn?: string;
  /** The ID of the Outpost LAG owner. */
  ownerId?: string;
  /** The current state of the Outpost LAG. */
  state?: string;
  /** The ID of the Outpost LAG. */
  outpostLagId?: string;
  /** The IDs of the local gateway virtual interfaces associated with the Outpost LAG. */
  localGatewayVirtualInterfaceIds?: string[];
  /** The service link virtual interface IDs associated with the Outpost LAG. */
  serviceLinkVirtualInterfaceIds?: string[];
  /** The tags associated with the Outpost LAG. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outpostLagSchema: Schema<OutpostLag> = s.object<OutpostLag>(
  {
    outpostArn: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    state: s.optional(s.string()),
    outpostLagId: s.optional(s.string()),
    localGatewayVirtualInterfaceIds: s.optional(s.array(s.string())),
    serviceLinkVirtualInterfaceIds: s.optional(s.array(s.string())),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      outpostArn: "OutpostArn",
      ownerId: "OwnerId",
      state: "State",
      outpostLagId: "OutpostLagId",
      localGatewayVirtualInterfaceIds: "LocalGatewayVirtualInterfaceIds",
      serviceLinkVirtualInterfaceIds: "ServiceLinkVirtualInterfaceIds",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
