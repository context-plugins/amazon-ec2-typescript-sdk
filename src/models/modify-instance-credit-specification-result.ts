import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  successfulInstanceCreditSpecificationItemSchema,
  type SuccessfulInstanceCreditSpecificationItem,
} from "./successful-instance-credit-specification-item.js";
import {
  unsuccessfulInstanceCreditSpecificationItemSchema,
  type UnsuccessfulInstanceCreditSpecificationItem,
} from "./unsuccessful-instance-credit-specification-item.js";

export type ModifyInstanceCreditSpecificationResult = {
  /**
   * Information about the instances whose credit option for CPU usage was successfully modified.
   */
  successfulInstanceCreditSpecifications?: SuccessfulInstanceCreditSpecificationItem[];
  /** Information about the instances whose credit option for CPU usage was not modified. */
  unsuccessfulInstanceCreditSpecifications?: UnsuccessfulInstanceCreditSpecificationItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyInstanceCreditSpecificationResultSchema: Schema<ModifyInstanceCreditSpecificationResult> =
  s.object<ModifyInstanceCreditSpecificationResult>(
    {
      successfulInstanceCreditSpecifications: s.optional(
        s.array(s.lazy(() => successfulInstanceCreditSpecificationItemSchema)),
      ),
      unsuccessfulInstanceCreditSpecifications: s.optional(
        s.array(s.lazy(() => unsuccessfulInstanceCreditSpecificationItemSchema)),
      ),
      _keysMap: {
        successfulInstanceCreditSpecifications: "SuccessfulInstanceCreditSpecifications",
        unsuccessfulInstanceCreditSpecifications: "UnsuccessfulInstanceCreditSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
