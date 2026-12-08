import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SuccessfulInstanceCreditSpecificationItem = {
  /** The ID of the instance. */
  instanceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const successfulInstanceCreditSpecificationItemSchema: Schema<SuccessfulInstanceCreditSpecificationItem> =
  s.object<SuccessfulInstanceCreditSpecificationItem>(
    {
      instanceId: s.optional(s.string()),
      _keysMap: {
        instanceId: "InstanceId",
      },
    },
    { additionalProperties: s.json() },
  );
