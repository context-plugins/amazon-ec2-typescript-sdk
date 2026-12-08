import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code. */
export const CodeUnsuccessfulInstanceCreditSpecificationItemError = {
  InvalidInstanceIdMalformed: "InvalidInstanceID.Malformed",
  InvalidInstanceIdNotFound: "InvalidInstanceID.NotFound",
  IncorrectInstanceState: "IncorrectInstanceState",
  InstanceCreditSpecificationNotSupported: "InstanceCreditSpecification.NotSupported",
} as const;
export type CodeUnsuccessfulInstanceCreditSpecificationItemError =
  | (typeof CodeUnsuccessfulInstanceCreditSpecificationItemError)[keyof typeof CodeUnsuccessfulInstanceCreditSpecificationItemError]
  | (string & {});

export const codeUnsuccessfulInstanceCreditSpecificationItemErrorSchema: EnumSchema<CodeUnsuccessfulInstanceCreditSpecificationItemError> =
  s.enumOf<CodeUnsuccessfulInstanceCreditSpecificationItemError>(
    CodeUnsuccessfulInstanceCreditSpecificationItemError,
  );
