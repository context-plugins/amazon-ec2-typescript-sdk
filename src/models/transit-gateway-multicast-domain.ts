import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateTransitGatewayMulticastDomainSchema,
  type StateTransitGatewayMulticastDomain,
} from "./state-transit-gateway-multicast-domain.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  transitGatewayMulticastDomainOptionsSchema,
  type TransitGatewayMulticastDomainOptions,
} from "./transit-gateway-multicast-domain-options.js";

export type TransitGatewayMulticastDomain = {
  /** The ID of the transit gateway multicast domain. */
  transitGatewayMulticastDomainId?: string;
  /** The ID of the transit gateway. */
  transitGatewayId?: string;
  /** The Amazon Resource Name (ARN) of the transit gateway multicast domain. */
  transitGatewayMulticastDomainArn?: string;
  /** The ID of the Amazon Web Services account that owns the transit gateway multicast domain. */
  ownerId?: string;
  options?: TransitGatewayMulticastDomainOptions;
  /** The state of the transit gateway multicast domain. */
  state?: StateTransitGatewayMulticastDomain;
  /** The time the transit gateway multicast domain was created. */
  creationTime?: Date;
  /** The tags for the transit gateway multicast domain. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayMulticastDomainSchema: Schema<TransitGatewayMulticastDomain> =
  s.object<TransitGatewayMulticastDomain>(
    {
      transitGatewayMulticastDomainId: s.optional(s.string()),
      transitGatewayId: s.optional(s.string()),
      transitGatewayMulticastDomainArn: s.optional(s.string()),
      ownerId: s.optional(s.string()),
      options: s.optional(s.lazy(() => transitGatewayMulticastDomainOptionsSchema)),
      state: s.optional(s.lazy(() => stateTransitGatewayMulticastDomainSchema)),
      creationTime: s.optional(s.dateTime()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        transitGatewayMulticastDomainId: "TransitGatewayMulticastDomainId",
        transitGatewayId: "TransitGatewayId",
        transitGatewayMulticastDomainArn: "TransitGatewayMulticastDomainArn",
        ownerId: "OwnerId",
        options: "Options",
        state: "State",
        creationTime: "CreationTime",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
