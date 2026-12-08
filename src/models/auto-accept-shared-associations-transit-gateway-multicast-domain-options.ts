import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to automatically cross-account subnet associations that are associated with the
 * transit gateway multicast domain.
 */
export const AutoAcceptSharedAssociationsTransitGatewayMulticastDomainOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type AutoAcceptSharedAssociationsTransitGatewayMulticastDomainOptions =
  | (typeof AutoAcceptSharedAssociationsTransitGatewayMulticastDomainOptions)[keyof typeof AutoAcceptSharedAssociationsTransitGatewayMulticastDomainOptions]
  | (string & {});

export const autoAcceptSharedAssociationsTransitGatewayMulticastDomainOptionsSchema: EnumSchema<AutoAcceptSharedAssociationsTransitGatewayMulticastDomainOptions> =
  s.enumOf<AutoAcceptSharedAssociationsTransitGatewayMulticastDomainOptions>(
    AutoAcceptSharedAssociationsTransitGatewayMulticastDomainOptions,
  );
