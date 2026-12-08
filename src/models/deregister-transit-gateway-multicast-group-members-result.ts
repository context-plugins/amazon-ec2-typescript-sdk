import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayMulticastDeregisteredGroupMembersSchema,
  type TransitGatewayMulticastDeregisteredGroupMembers,
} from "./transit-gateway-multicast-deregistered-group-members.js";

export type DeregisterTransitGatewayMulticastGroupMembersResult = {
  deregisteredMulticastGroupMembers?: TransitGatewayMulticastDeregisteredGroupMembers;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterTransitGatewayMulticastGroupMembersResultSchema: Schema<DeregisterTransitGatewayMulticastGroupMembersResult> =
  s.object<DeregisterTransitGatewayMulticastGroupMembersResult>(
    {
      deregisteredMulticastGroupMembers: s.optional(
        s.lazy(() => transitGatewayMulticastDeregisteredGroupMembersSchema),
      ),
      _keysMap: {
        deregisteredMulticastGroupMembers: "DeregisteredMulticastGroupMembers",
      },
    },
    { additionalProperties: s.json() },
  );
