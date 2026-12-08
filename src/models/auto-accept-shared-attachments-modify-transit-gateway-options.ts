import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enable or disable automatic acceptance of attachment requests. */
export const AutoAcceptSharedAttachmentsModifyTransitGatewayOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type AutoAcceptSharedAttachmentsModifyTransitGatewayOptions =
  | (typeof AutoAcceptSharedAttachmentsModifyTransitGatewayOptions)[keyof typeof AutoAcceptSharedAttachmentsModifyTransitGatewayOptions]
  | (string & {});

export const autoAcceptSharedAttachmentsModifyTransitGatewayOptionsSchema: EnumSchema<AutoAcceptSharedAttachmentsModifyTransitGatewayOptions> =
  s.enumOf<AutoAcceptSharedAttachmentsModifyTransitGatewayOptions>(
    AutoAcceptSharedAttachmentsModifyTransitGatewayOptions,
  );
