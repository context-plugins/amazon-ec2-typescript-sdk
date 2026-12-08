import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayPolicyTableAssociationSchema,
  type TransitGatewayPolicyTableAssociation,
} from "./transit-gateway-policy-table-association.js";

export type DisassociateTransitGatewayPolicyTableResult = {
  association?: TransitGatewayPolicyTableAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateTransitGatewayPolicyTableResultSchema: Schema<DisassociateTransitGatewayPolicyTableResult> =
  s.object<DisassociateTransitGatewayPolicyTableResult>(
    {
      association: s.optional(s.lazy(() => transitGatewayPolicyTableAssociationSchema)),
      _keysMap: {
        association: "Association",
      },
    },
    { additionalProperties: s.json() },
  );
