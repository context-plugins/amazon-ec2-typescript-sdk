import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountAttributeSchema, type AccountAttribute } from "./account-attribute.js";

export type DescribeAccountAttributesResult = {
  /** Information about the account attributes. */
  accountAttributes?: AccountAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountAttributesResultSchema: Schema<DescribeAccountAttributesResult> =
  s.object<DescribeAccountAttributesResult>(
    {
      accountAttributes: s.optional(s.array(s.lazy(() => accountAttributeSchema))),
      _keysMap: {
        accountAttributes: "AccountAttributes",
      },
    },
    { additionalProperties: s.json() },
  );
