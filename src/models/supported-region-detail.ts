import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SupportedRegionDetail = {
  /** The Region code. */
  region?: string;
  /**
   * The service state. The possible values are Pending, Available, Deleting, Deleted, Failed, and
   * Closed.
   */
  serviceState?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supportedRegionDetailSchema: Schema<SupportedRegionDetail> = s.object<SupportedRegionDetail>(
  {
    region: s.optional(s.string()),
    serviceState: s.optional(s.string()),
    _keysMap: {
      region: "Region",
      serviceState: "ServiceState",
    },
  },
  { additionalProperties: s.json() },
);
