import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the transit gateway policy table */
export const StateTransitGatewayPolicyTable = {
  Pending: "pending",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type StateTransitGatewayPolicyTable =
  | (typeof StateTransitGatewayPolicyTable)[keyof typeof StateTransitGatewayPolicyTable]
  | (string & {});

export const stateTransitGatewayPolicyTableSchema: EnumSchema<StateTransitGatewayPolicyTable> =
  s.enumOf<StateTransitGatewayPolicyTable>(StateTransitGatewayPolicyTable);
