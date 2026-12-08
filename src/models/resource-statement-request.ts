import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceStatementRequest = {
  /** The resources. */
  resources?: string[];
  /** The resource types. */
  resourceTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceStatementRequestSchema: Schema<ResourceStatementRequest> =
  s.object<ResourceStatementRequest>(
    {
      resources: s.optional(s.array(s.string())),
      resourceTypes: s.optional(s.array(s.string())),
      _keysMap: {
        resources: "Resources",
        resourceTypes: "ResourceTypes",
      },
    },
    { additionalProperties: s.json() },
  );
