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

export type DisassociateApplicationStatusCheckResult = {
  /** The associations that were successfully removed. */
  successfulResults?: SuccessfulAssociationResponseObject[];
  /** The associations that failed to be removed. */
  unsuccessfulResults?: UnsuccessfulAssociationResponseObject[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateApplicationStatusCheckResultSchema: Schema<DisassociateApplicationStatusCheckResult> =
  s.object<DisassociateApplicationStatusCheckResult>(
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
