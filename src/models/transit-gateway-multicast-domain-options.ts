import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoAcceptSharedAssociationsTransitGatewayMulticastDomainOptionsSchema,
  type AutoAcceptSharedAssociationsTransitGatewayMulticastDomainOptions,
} from "./auto-accept-shared-associations-transit-gateway-multicast-domain-options.js";
import {
  igmpv2SupportTransitGatewayMulticastDomainOptionsSchema,
  type Igmpv2SupportTransitGatewayMulticastDomainOptions,
} from "./igmpv2-support-transit-gateway-multicast-domain-options.js";
import {
  staticSourcesSupportTransitGatewayMulticastDomainOptionsSchema,
  type StaticSourcesSupportTransitGatewayMulticastDomainOptions,
} from "./static-sources-support-transit-gateway-multicast-domain-options.js";

export type TransitGatewayMulticastDomainOptions = {
  /**
   * Indicates whether Internet Group Management Protocol (IGMP) version 2 is turned on for the
   * transit gateway multicast domain.
   */
  igmpv2Support?: Igmpv2SupportTransitGatewayMulticastDomainOptions;
  /**
   * Indicates whether support for statically configuring transit gateway multicast group sources is
   * turned on.
   */
  staticSourcesSupport?: StaticSourcesSupportTransitGatewayMulticastDomainOptions;
  /**
   * Indicates whether to automatically cross-account subnet associations that are associated with
   * the transit gateway multicast domain.
   */
  autoAcceptSharedAssociations?: AutoAcceptSharedAssociationsTransitGatewayMulticastDomainOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayMulticastDomainOptionsSchema: Schema<TransitGatewayMulticastDomainOptions> =
  s.object<TransitGatewayMulticastDomainOptions>(
    {
      igmpv2Support: s.optional(s.lazy(() => igmpv2SupportTransitGatewayMulticastDomainOptionsSchema)),
      staticSourcesSupport: s.optional(
        s.lazy(() => staticSourcesSupportTransitGatewayMulticastDomainOptionsSchema),
      ),
      autoAcceptSharedAssociations: s.optional(
        s.lazy(() => autoAcceptSharedAssociationsTransitGatewayMulticastDomainOptionsSchema),
      ),
      _keysMap: {
        igmpv2Support: "Igmpv2Support",
        staticSourcesSupport: "StaticSourcesSupport",
        autoAcceptSharedAssociations: "AutoAcceptSharedAssociations",
      },
    },
    { additionalProperties: s.json() },
  );
