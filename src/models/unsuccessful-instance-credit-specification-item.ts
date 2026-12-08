import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  unsuccessfulInstanceCreditSpecificationItemErrorSchema,
  type UnsuccessfulInstanceCreditSpecificationItemError,
} from "./unsuccessful-instance-credit-specification-item-error.js";

export type UnsuccessfulInstanceCreditSpecificationItem = {
  /** The ID of the instance. */
  instanceId?: string;
  error?: UnsuccessfulInstanceCreditSpecificationItemError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unsuccessfulInstanceCreditSpecificationItemSchema: Schema<UnsuccessfulInstanceCreditSpecificationItem> =
  s.object<UnsuccessfulInstanceCreditSpecificationItem>(
    {
      instanceId: s.optional(s.string()),
      error: s.optional(s.lazy(() => unsuccessfulInstanceCreditSpecificationItemErrorSchema)),
      _keysMap: {
        instanceId: "InstanceId",
        error: "Error",
      },
    },
    { additionalProperties: s.json() },
  );
