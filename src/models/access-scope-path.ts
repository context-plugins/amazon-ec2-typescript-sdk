import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pathStatementSchema, type PathStatement } from "./path-statement.js";
import {
  throughResourcesStatementSchema,
  type ThroughResourcesStatement,
} from "./through-resources-statement.js";

export type AccessScopePath = {
  source?: PathStatement;
  destination?: PathStatement;
  /** The through resources. */
  throughResources?: ThroughResourcesStatement[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessScopePathSchema: Schema<AccessScopePath> = s.object<AccessScopePath>(
  {
    source: s.optional(s.lazy(() => pathStatementSchema)),
    destination: s.optional(s.lazy(() => pathStatementSchema)),
    throughResources: s.optional(s.array(s.lazy(() => throughResourcesStatementSchema))),
    _keysMap: {
      source: "Source",
      destination: "Destination",
      throughResources: "ThroughResources",
    },
  },
  { additionalProperties: s.json() },
);
