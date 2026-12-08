import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoAcceptSharedAssociationsSchema,
  type AutoAcceptSharedAssociations,
} from "./auto-accept-shared-associations.js";
import { igmpv2SupportSchema, type Igmpv2Support } from "./igmpv2-support.js";
import { staticSourcesSupportSchema, type StaticSourcesSupport } from "./static-sources-support.js";

export type CreateTransitGatewayMulticastDomainRequestOptions = {
  /**
   * Specify whether to enable Internet Group Management Protocol (IGMP) version 2 for the transit
   * gateway multicast domain.
   */
  igmpv2Support?: Igmpv2Support;
  /**
   * Specify whether to enable support for statically configuring multicast group sources for a
   * domain.
   */
  staticSourcesSupport?: StaticSourcesSupport;
  /**
   * Indicates whether to automatically accept cross-account subnet associations that are associated
   * with the transit gateway multicast domain.
   */
  autoAcceptSharedAssociations?: AutoAcceptSharedAssociations;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayMulticastDomainRequestOptionsSchema: Schema<CreateTransitGatewayMulticastDomainRequestOptions> =
  s.object<CreateTransitGatewayMulticastDomainRequestOptions>(
    {
      igmpv2Support: s.optional(s.lazy(() => igmpv2SupportSchema)),
      staticSourcesSupport: s.optional(s.lazy(() => staticSourcesSupportSchema)),
      autoAcceptSharedAssociations: s.optional(s.lazy(() => autoAcceptSharedAssociationsSchema)),
      _keysMap: {
        igmpv2Support: "Igmpv2Support",
        staticSourcesSupport: "StaticSourcesSupport",
        autoAcceptSharedAssociations: "AutoAcceptSharedAssociations",
      },
    },
    { additionalProperties: s.json() },
  );
