import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeUnsuccessfulInstanceCreditSpecificationItemErrorSchema,
  type CodeUnsuccessfulInstanceCreditSpecificationItemError,
} from "./code-unsuccessful-instance-credit-specification-item-error.js";

export type UnsuccessfulInstanceCreditSpecificationItemError = {
  /** The error code. */
  code?: CodeUnsuccessfulInstanceCreditSpecificationItemError;
  /** The applicable error message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unsuccessfulInstanceCreditSpecificationItemErrorSchema: Schema<UnsuccessfulInstanceCreditSpecificationItemError> =
  s.object<UnsuccessfulInstanceCreditSpecificationItemError>(
    {
      code: s.optional(s.lazy(() => codeUnsuccessfulInstanceCreditSpecificationItemErrorSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
