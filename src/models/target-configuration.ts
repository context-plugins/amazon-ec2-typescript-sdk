import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetConfiguration = {
  /**
   * The number of instances the Convertible Reserved Instance offering can be applied to. This
   * parameter is reserved and cannot be specified in a request
   */
  instanceCount?: number;
  /** The ID of the Convertible Reserved Instance offering. */
  offeringId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetConfigurationSchema: Schema<TargetConfiguration> = s.object<TargetConfiguration>(
  {
    instanceCount: s.optional(s.int()),
    offeringId: s.optional(s.string()),
    _keysMap: {
      instanceCount: "InstanceCount",
      offeringId: "OfferingId",
    },
  },
  { additionalProperties: s.json() },
);
