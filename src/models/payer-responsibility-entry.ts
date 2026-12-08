import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { payerResponsibilityTypeSchema, type PayerResponsibilityType } from "./payer-responsibility-type.js";
import {
  scopePayerResponsibilityEntrySchema,
  type ScopePayerResponsibilityEntry,
} from "./scope-payer-responsibility-entry.js";

export type PayerResponsibilityEntry = {
  /** The scope of usage/charges. */
  scope?: ScopePayerResponsibilityEntry;
  /** The Amazon Web Services account to which the usage is charged. */
  payerResponsibilityType?: PayerResponsibilityType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const payerResponsibilityEntrySchema: Schema<PayerResponsibilityEntry> =
  s.object<PayerResponsibilityEntry>(
    {
      scope: s.optional(s.lazy(() => scopePayerResponsibilityEntrySchema)),
      payerResponsibilityType: s.optional(s.lazy(() => payerResponsibilityTypeSchema)),
      _keysMap: {
        scope: "Scope",
        payerResponsibilityType: "PayerResponsibilityType",
      },
    },
    { additionalProperties: s.json() },
  );
