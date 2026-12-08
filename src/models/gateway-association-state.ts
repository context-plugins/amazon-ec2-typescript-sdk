import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the gateway association. */
export const GatewayAssociationState = {
  Associated: "associated",
  NotAssociated: "not-associated",
  Associating: "associating",
  Disassociating: "disassociating",
} as const;
export type GatewayAssociationState =
  | (typeof GatewayAssociationState)[keyof typeof GatewayAssociationState]
  | (string & {});

export const gatewayAssociationStateSchema: EnumSchema<GatewayAssociationState> =
  s.enumOf<GatewayAssociationState>(GatewayAssociationState);
