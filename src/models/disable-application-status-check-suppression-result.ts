import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  successfulSuppressionResponseObjectSchema,
  type SuccessfulSuppressionResponseObject,
} from "./successful-suppression-response-object.js";
import {
  unsuccessfulSuppressionResponseObjectSchema,
  type UnsuccessfulSuppressionResponseObject,
} from "./unsuccessful-suppression-response-object.js";

export type DisableApplicationStatusCheckSuppressionResult = {
  /** The instances for which suppression was successfully disabled. */
  successfulResults?: SuccessfulSuppressionResponseObject[];
  /** The instances for which suppression failed to be disabled. */
  unsuccessfulResults?: UnsuccessfulSuppressionResponseObject[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableApplicationStatusCheckSuppressionResultSchema: Schema<DisableApplicationStatusCheckSuppressionResult> =
  s.object<DisableApplicationStatusCheckSuppressionResult>(
    {
      successfulResults: s.optional(s.array(s.lazy(() => successfulSuppressionResponseObjectSchema))),
      unsuccessfulResults: s.optional(s.array(s.lazy(() => unsuccessfulSuppressionResponseObjectSchema))),
      _keysMap: {
        successfulResults: "SuccessfulResults",
        unsuccessfulResults: "UnsuccessfulResults",
      },
    },
    { additionalProperties: s.json() },
  );
