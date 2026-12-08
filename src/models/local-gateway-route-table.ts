import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";
import { stateReasonSchema, type StateReason } from "./state-reason.js";
import { tagSchema, type Tag } from "./tag.js";

export type LocalGatewayRouteTable = {
  /** The ID of the local gateway route table. */
  localGatewayRouteTableId?: string;
  /** The Amazon Resource Name (ARN) of the local gateway route table. */
  localGatewayRouteTableArn?: string;
  /** The ID of the local gateway. */
  localGatewayId?: string;
  /** The Amazon Resource Name (ARN) of the Outpost. */
  outpostArn?: string;
  /** The ID of the Amazon Web Services account that owns the local gateway route table. */
  ownerId?: string;
  /** The state of the local gateway route table. */
  state?: string;
  /** The tags assigned to the local gateway route table. */
  tags?: Tag[];
  /** The mode of the local gateway route table. */
  mode?: Mode;
  stateReason?: StateReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localGatewayRouteTableSchema: Schema<LocalGatewayRouteTable> = s.object<LocalGatewayRouteTable>(
  {
    localGatewayRouteTableId: s.optional(s.string()),
    localGatewayRouteTableArn: s.optional(s.string()),
    localGatewayId: s.optional(s.string()),
    outpostArn: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    state: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    mode: s.optional(s.lazy(() => modeSchema)),
    stateReason: s.optional(s.lazy(() => stateReasonSchema)),
    _keysMap: {
      localGatewayRouteTableId: "LocalGatewayRouteTableId",
      localGatewayRouteTableArn: "LocalGatewayRouteTableArn",
      localGatewayId: "LocalGatewayId",
      outpostArn: "OutpostArn",
      ownerId: "OwnerId",
      state: "State",
      tags: "Tags",
      mode: "Mode",
      stateReason: "StateReason",
    },
  },
  { additionalProperties: s.json() },
);
