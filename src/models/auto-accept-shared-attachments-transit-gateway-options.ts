import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether attachment requests are automatically accepted. */
export const AutoAcceptSharedAttachmentsTransitGatewayOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type AutoAcceptSharedAttachmentsTransitGatewayOptions =
  | (typeof AutoAcceptSharedAttachmentsTransitGatewayOptions)[keyof typeof AutoAcceptSharedAttachmentsTransitGatewayOptions]
  | (string & {});

export const autoAcceptSharedAttachmentsTransitGatewayOptionsSchema: EnumSchema<AutoAcceptSharedAttachmentsTransitGatewayOptions> =
  s.enumOf<AutoAcceptSharedAttachmentsTransitGatewayOptions>(
    AutoAcceptSharedAttachmentsTransitGatewayOptions,
  );
