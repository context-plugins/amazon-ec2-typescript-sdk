import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceStatementSchema, type ResourceStatement } from "./resource-statement.js";

export type ThroughResourcesStatement = {
  resourceStatement?: ResourceStatement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const throughResourcesStatementSchema: Schema<ThroughResourcesStatement> =
  s.object<ThroughResourcesStatement>(
    {
      resourceStatement: s.optional(s.lazy(() => resourceStatementSchema)),
      _keysMap: {
        resourceStatement: "ResourceStatement",
      },
    },
    { additionalProperties: s.json() },
  );
