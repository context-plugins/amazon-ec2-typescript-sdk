import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the propagation route table. */
export const StateTransitGatewayAttachmentPropagation = {
  Enabling: "enabling",
  Enabled: "enabled",
  Disabling: "disabling",
  Disabled: "disabled",
} as const;
export type StateTransitGatewayAttachmentPropagation =
  | (typeof StateTransitGatewayAttachmentPropagation)[keyof typeof StateTransitGatewayAttachmentPropagation]
  | (string & {});

export const stateTransitGatewayAttachmentPropagationSchema: EnumSchema<StateTransitGatewayAttachmentPropagation> =
  s.enumOf<StateTransitGatewayAttachmentPropagation>(StateTransitGatewayAttachmentPropagation);
