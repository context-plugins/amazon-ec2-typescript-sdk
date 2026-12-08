import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetConfigurationRequest = {
  /**
   * The number of instances the Convertible Reserved Instance offering can be applied to. This
   * parameter is reserved and cannot be specified in a request
   */
  instanceCount?: number;
  /** The Convertible Reserved Instance offering ID. */
  offeringId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetConfigurationRequestSchema: Schema<TargetConfigurationRequest> =
  s.object<TargetConfigurationRequest>(
    {
      instanceCount: s.optional(s.int()),
      offeringId: s.string(),
      _keysMap: {
        instanceCount: "InstanceCount",
        offeringId: "OfferingId",
      },
    },
    { additionalProperties: s.json() },
  );
