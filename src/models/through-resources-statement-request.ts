import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceStatementRequestSchema,
  type ResourceStatementRequest,
} from "./resource-statement-request.js";

export type ThroughResourcesStatementRequest = {
  resourceStatement?: ResourceStatementRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const throughResourcesStatementRequestSchema: Schema<ThroughResourcesStatementRequest> =
  s.object<ThroughResourcesStatementRequest>(
    {
      resourceStatement: s.optional(s.lazy(() => resourceStatementRequestSchema)),
      _keysMap: {
        resourceStatement: "ResourceStatement",
      },
    },
    { additionalProperties: s.json() },
  );
