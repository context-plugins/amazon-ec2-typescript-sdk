import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayMulticastDomainAssociationSchema,
  type TransitGatewayMulticastDomainAssociation,
} from "./transit-gateway-multicast-domain-association.js";

export type GetTransitGatewayMulticastDomainAssociationsResult = {
  /** Information about the multicast domain associations. */
  multicastDomainAssociations?: TransitGatewayMulticastDomainAssociation[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTransitGatewayMulticastDomainAssociationsResultSchema: Schema<GetTransitGatewayMulticastDomainAssociationsResult> =
  s.object<GetTransitGatewayMulticastDomainAssociationsResult>(
    {
      multicastDomainAssociations: s.optional(
        s.array(s.lazy(() => transitGatewayMulticastDomainAssociationSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        multicastDomainAssociations: "MulticastDomainAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
