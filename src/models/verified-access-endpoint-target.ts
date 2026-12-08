import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifiedAccessEndpointTarget = {
  /** The ID of the Verified Access endpoint. */
  verifiedAccessEndpointId?: string;
  /** The IP address of the target. */
  verifiedAccessEndpointTargetIpAddress?: string;
  /** The DNS name of the target. */
  verifiedAccessEndpointTargetDns?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessEndpointTargetSchema: Schema<VerifiedAccessEndpointTarget> =
  s.object<VerifiedAccessEndpointTarget>(
    {
      verifiedAccessEndpointId: s.optional(s.string()),
      verifiedAccessEndpointTargetIpAddress: s.optional(s.string()),
      verifiedAccessEndpointTargetDns: s.optional(s.string()),
      _keysMap: {
        verifiedAccessEndpointId: "VerifiedAccessEndpointId",
        verifiedAccessEndpointTargetIpAddress: "VerifiedAccessEndpointTargetIpAddress",
        verifiedAccessEndpointTargetDns: "VerifiedAccessEndpointTargetDns",
      },
    },
    { additionalProperties: s.json() },
  );
