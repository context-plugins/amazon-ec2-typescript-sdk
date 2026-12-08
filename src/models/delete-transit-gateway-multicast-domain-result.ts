import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayMulticastDomainSchema,
  type TransitGatewayMulticastDomain,
} from "./transit-gateway-multicast-domain.js";

export type DeleteTransitGatewayMulticastDomainResult = {
  transitGatewayMulticastDomain?: TransitGatewayMulticastDomain;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTransitGatewayMulticastDomainResultSchema: Schema<DeleteTransitGatewayMulticastDomainResult> =
  s.object<DeleteTransitGatewayMulticastDomainResult>(
    {
      transitGatewayMulticastDomain: s.optional(s.lazy(() => transitGatewayMulticastDomainSchema)),
      _keysMap: {
        transitGatewayMulticastDomain: "TransitGatewayMulticastDomain",
      },
    },
    { additionalProperties: s.json() },
  );
