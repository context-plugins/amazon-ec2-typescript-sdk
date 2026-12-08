import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateTransitGatewayPolicyTableSchema,
  type StateTransitGatewayPolicyTable,
} from "./state-transit-gateway-policy-table.js";
import { tagSchema, type Tag } from "./tag.js";

export type TransitGatewayPolicyTable = {
  /** The ID of the transit gateway policy table. */
  transitGatewayPolicyTableId?: string;
  /** The ID of the transit gateway. */
  transitGatewayId?: string;
  /** The state of the transit gateway policy table */
  state?: StateTransitGatewayPolicyTable;
  /** The timestamp when the transit gateway policy table was created. */
  creationTime?: Date;
  /** he key-value pairs associated with the transit gateway policy table. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayPolicyTableSchema: Schema<TransitGatewayPolicyTable> =
  s.object<TransitGatewayPolicyTable>(
    {
      transitGatewayPolicyTableId: s.optional(s.string()),
      transitGatewayId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateTransitGatewayPolicyTableSchema)),
      creationTime: s.optional(s.dateTime()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        transitGatewayPolicyTableId: "TransitGatewayPolicyTableId",
        transitGatewayId: "TransitGatewayId",
        state: "State",
        creationTime: "CreationTime",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
