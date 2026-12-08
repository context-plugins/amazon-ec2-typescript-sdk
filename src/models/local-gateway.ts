import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type LocalGateway = {
  /** The ID of the local gateway. */
  localGatewayId?: string;
  /** The Amazon Resource Name (ARN) of the Outpost. */
  outpostArn?: string;
  /** The ID of the Amazon Web Services account that owns the local gateway. */
  ownerId?: string;
  /** The state of the local gateway. */
  state?: string;
  /** The tags assigned to the local gateway. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localGatewaySchema: Schema<LocalGateway> = s.object<LocalGateway>(
  {
    localGatewayId: s.optional(s.string()),
    outpostArn: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    state: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      localGatewayId: "LocalGatewayId",
      outpostArn: "OutpostArn",
      ownerId: "OwnerId",
      state: "State",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
