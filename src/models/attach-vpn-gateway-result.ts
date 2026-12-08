import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcAttachmentSchema, type VpcAttachment } from "./vpc-attachment.js";

export type AttachVpnGatewayResult = {
  vpcAttachment?: VpcAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachVpnGatewayResultSchema: Schema<AttachVpnGatewayResult> = s.object<AttachVpnGatewayResult>(
  {
    vpcAttachment: s.optional(s.lazy(() => vpcAttachmentSchema)),
    _keysMap: {
      vpcAttachment: "VpcAttachment",
    },
  },
  { additionalProperties: s.json() },
);
