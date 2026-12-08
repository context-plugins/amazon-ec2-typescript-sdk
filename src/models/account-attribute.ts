import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountAttributeValueSchema, type AccountAttributeValue } from "./account-attribute-value.js";

export type AccountAttribute = {
  /** The name of the account attribute. */
  attributeName?: string;
  /** The values for the account attribute. */
  attributeValues?: AccountAttributeValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountAttributeSchema: Schema<AccountAttribute> = s.object<AccountAttribute>(
  {
    attributeName: s.optional(s.string()),
    attributeValues: s.optional(s.array(s.lazy(() => accountAttributeValueSchema))),
    _keysMap: {
      attributeName: "AttributeName",
      attributeValues: "AttributeValues",
    },
  },
  { additionalProperties: s.json() },
);
