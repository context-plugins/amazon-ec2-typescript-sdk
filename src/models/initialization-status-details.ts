import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { initializationTypeSchema, type InitializationType } from "./initialization-type.js";

export type InitializationStatusDetails = {
  /**
   * The method used for volume initialization. Possible values include: default - Volume
   * initialized using the default volume initialization rate or fast snapshot restore.
   * provisioned-rate - Volume initialized using an Amazon EBS Provisioned Rate for Volume
   * Initialization. volume-copy - Volume copy initialized at the rate for volume copies.
   */
  initializationType?: InitializationType;
  /**
   * The current volume initialization progress as a percentage (0-100). Returns 100 when volume
   * initialization has completed.
   */
  progress?: number;
  /**
   * The estimated remaining time, in seconds, for volume initialization to complete. Returns 0 when
   * volume initialization has completed. Only available for volumes created with Amazon EBS
   * Provisioned Rate for Volume Initialization.
   */
  estimatedTimeToCompleteInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const initializationStatusDetailsSchema: Schema<InitializationStatusDetails> =
  s.object<InitializationStatusDetails>(
    {
      initializationType: s.optional(s.lazy(() => initializationTypeSchema)),
      progress: s.optional(s.int()),
      estimatedTimeToCompleteInSeconds: s.optional(s.int()),
      _keysMap: {
        initializationType: "InitializationType",
        progress: "Progress",
        estimatedTimeToCompleteInSeconds: "EstimatedTimeToCompleteInSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
