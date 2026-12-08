import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayMulticastDomainAssociationsSchema,
  type TransitGatewayMulticastDomainAssociations,
} from "./transit-gateway-multicast-domain-associations.js";

export type RejectTransitGatewayMulticastDomainAssociationsResult = {
  associations?: TransitGatewayMulticastDomainAssociations;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rejectTransitGatewayMulticastDomainAssociationsResultSchema: Schema<RejectTransitGatewayMulticastDomainAssociationsResult> =
  s.object<RejectTransitGatewayMulticastDomainAssociationsResult>(
    {
      associations: s.optional(s.lazy(() => transitGatewayMulticastDomainAssociationsSchema)),
      _keysMap: {
        associations: "Associations",
      },
    },
    { additionalProperties: s.json() },
  );
