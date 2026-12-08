import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayMulticastDomainAssociationsSchema,
  type TransitGatewayMulticastDomainAssociations,
} from "./transit-gateway-multicast-domain-associations.js";

export type AcceptTransitGatewayMulticastDomainAssociationsResult = {
  associations?: TransitGatewayMulticastDomainAssociations;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptTransitGatewayMulticastDomainAssociationsResultSchema: Schema<AcceptTransitGatewayMulticastDomainAssociationsResult> =
  s.object<AcceptTransitGatewayMulticastDomainAssociationsResult>(
    {
      associations: s.optional(s.lazy(() => transitGatewayMulticastDomainAssociationsSchema)),
      _keysMap: {
        associations: "Associations",
      },
    },
    { additionalProperties: s.json() },
  );
