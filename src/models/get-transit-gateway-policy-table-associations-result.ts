import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayPolicyTableAssociationSchema,
  type TransitGatewayPolicyTableAssociation,
} from "./transit-gateway-policy-table-association.js";

export type GetTransitGatewayPolicyTableAssociationsResult = {
  /** Returns details about the transit gateway policy table association. */
  associations?: TransitGatewayPolicyTableAssociation[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTransitGatewayPolicyTableAssociationsResultSchema: Schema<GetTransitGatewayPolicyTableAssociationsResult> =
  s.object<GetTransitGatewayPolicyTableAssociationsResult>(
    {
      associations: s.optional(s.array(s.lazy(() => transitGatewayPolicyTableAssociationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        associations: "Associations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
