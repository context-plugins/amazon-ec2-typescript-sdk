import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProvisionedBandwidth = {
  /** Reserved. */
  provisionTime?: Date;
  /** Reserved. */
  provisioned?: string;
  /** Reserved. */
  requestTime?: Date;
  /** Reserved. */
  requested?: string;
  /** Reserved. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisionedBandwidthSchema: Schema<ProvisionedBandwidth> = s.object<ProvisionedBandwidth>(
  {
    provisionTime: s.optional(s.dateTime()),
    provisioned: s.optional(s.string()),
    requestTime: s.optional(s.dateTime()),
    requested: s.optional(s.string()),
    status: s.optional(s.string()),
    _keysMap: {
      provisionTime: "ProvisionTime",
      provisioned: "Provisioned",
      requestTime: "RequestTime",
      requested: "Requested",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
