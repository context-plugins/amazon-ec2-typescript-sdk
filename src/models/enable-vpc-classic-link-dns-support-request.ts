import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableVpcClassicLinkDnsSupportRequest = {
  /** The ID of the VPC. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableVpcClassicLinkDnsSupportRequestSchema: Schema<EnableVpcClassicLinkDnsSupportRequest> =
  s.object<EnableVpcClassicLinkDnsSupportRequest>(
    {
      vpcId: s.optional(s.string()),
      _keysMap: {
        vpcId: "VpcId",
      },
    },
    { additionalProperties: s.json() },
  );
