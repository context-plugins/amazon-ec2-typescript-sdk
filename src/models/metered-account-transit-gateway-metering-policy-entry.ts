import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Amazon Web Services account ID to which the metered traffic is attributed. */
export const MeteredAccountTransitGatewayMeteringPolicyEntry = {
  SourceAttachmentOwner: "source-attachment-owner",
  DestinationAttachmentOwner: "destination-attachment-owner",
  TransitGatewayOwner: "transit-gateway-owner",
} as const;
export type MeteredAccountTransitGatewayMeteringPolicyEntry =
  | (typeof MeteredAccountTransitGatewayMeteringPolicyEntry)[keyof typeof MeteredAccountTransitGatewayMeteringPolicyEntry]
  | (string & {});

export const meteredAccountTransitGatewayMeteringPolicyEntrySchema: EnumSchema<MeteredAccountTransitGatewayMeteringPolicyEntry> =
  s.enumOf<MeteredAccountTransitGatewayMeteringPolicyEntry>(MeteredAccountTransitGatewayMeteringPolicyEntry);
