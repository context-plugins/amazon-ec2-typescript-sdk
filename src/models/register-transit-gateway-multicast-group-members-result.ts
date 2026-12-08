import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayMulticastRegisteredGroupMembersSchema,
  type TransitGatewayMulticastRegisteredGroupMembers,
} from "./transit-gateway-multicast-registered-group-members.js";

export type RegisterTransitGatewayMulticastGroupMembersResult = {
  registeredMulticastGroupMembers?: TransitGatewayMulticastRegisteredGroupMembers;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerTransitGatewayMulticastGroupMembersResultSchema: Schema<RegisterTransitGatewayMulticastGroupMembersResult> =
  s.object<RegisterTransitGatewayMulticastGroupMembersResult>(
    {
      registeredMulticastGroupMembers: s.optional(
        s.lazy(() => transitGatewayMulticastRegisteredGroupMembersSchema),
      ),
      _keysMap: {
        registeredMulticastGroupMembers: "RegisteredMulticastGroupMembers",
      },
    },
    { additionalProperties: s.json() },
  );
