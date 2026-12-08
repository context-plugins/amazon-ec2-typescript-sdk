import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayClientVpnAttachmentSchema,
  type TransitGatewayClientVpnAttachment,
} from "./transit-gateway-client-vpn-attachment.js";

export type DeleteTransitGatewayClientVpnAttachmentResult = {
  transitGatewayClientVpnAttachment?: TransitGatewayClientVpnAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTransitGatewayClientVpnAttachmentResultSchema: Schema<DeleteTransitGatewayClientVpnAttachmentResult> =
  s.object<DeleteTransitGatewayClientVpnAttachmentResult>(
    {
      transitGatewayClientVpnAttachment: s.optional(s.lazy(() => transitGatewayClientVpnAttachmentSchema)),
      _keysMap: {
        transitGatewayClientVpnAttachment: "TransitGatewayClientVpnAttachment",
      },
    },
    { additionalProperties: s.json() },
  );
