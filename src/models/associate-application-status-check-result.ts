import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  successfulAssociationResponseObjectSchema,
  type SuccessfulAssociationResponseObject,
} from "./successful-association-response-object.js";
import {
  unsuccessfulAssociationResponseObjectSchema,
  type UnsuccessfulAssociationResponseObject,
} from "./unsuccessful-association-response-object.js";

export type AssociateApplicationStatusCheckResult = {
  /** The associations that were successfully created. */
  successfulResults?: SuccessfulAssociationResponseObject[];
  /** The associations that failed to be created. */
  unsuccessfulResults?: UnsuccessfulAssociationResponseObject[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateApplicationStatusCheckResultSchema: Schema<AssociateApplicationStatusCheckResult> =
  s.object<AssociateApplicationStatusCheckResult>(
    {
      successfulResults: s.optional(s.array(s.lazy(() => successfulAssociationResponseObjectSchema))),
      unsuccessfulResults: s.optional(s.array(s.lazy(() => unsuccessfulAssociationResponseObjectSchema))),
      _keysMap: {
        successfulResults: "SuccessfulResults",
        unsuccessfulResults: "UnsuccessfulResults",
      },
    },
    { additionalProperties: s.json() },
  );
