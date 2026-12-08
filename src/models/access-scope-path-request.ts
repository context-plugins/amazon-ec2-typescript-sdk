import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pathStatementRequestSchema, type PathStatementRequest } from "./path-statement-request.js";
import {
  throughResourcesStatementRequestSchema,
  type ThroughResourcesStatementRequest,
} from "./through-resources-statement-request.js";

export type AccessScopePathRequest = {
  source?: PathStatementRequest;
  destination?: PathStatementRequest;
  /** The through resources. */
  throughResources?: ThroughResourcesStatementRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessScopePathRequestSchema: Schema<AccessScopePathRequest> = s.object<AccessScopePathRequest>(
  {
    source: s.optional(s.lazy(() => pathStatementRequestSchema)),
    destination: s.optional(s.lazy(() => pathStatementRequestSchema)),
    throughResources: s.optional(s.array(s.lazy(() => throughResourcesStatementRequestSchema))),
    _keysMap: {
      source: "Source",
      destination: "Destination",
      throughResources: "ThroughResources",
    },
  },
  { additionalProperties: s.json() },
);
