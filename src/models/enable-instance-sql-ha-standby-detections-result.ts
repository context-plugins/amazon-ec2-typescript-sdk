import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { registeredInstanceSchema, type RegisteredInstance } from "./registered-instance.js";

export type EnableInstanceSqlHaStandbyDetectionsResult = {
  /**
   * Information about the instances that were enabled for SQL Server High Availability standby
   * detection monitoring.
   */
  instances?: RegisteredInstance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableInstanceSqlHaStandbyDetectionsResultSchema: Schema<EnableInstanceSqlHaStandbyDetectionsResult> =
  s.object<EnableInstanceSqlHaStandbyDetectionsResult>(
    {
      instances: s.optional(s.array(s.lazy(() => registeredInstanceSchema))),
      _keysMap: {
        instances: "Instances",
      },
    },
    { additionalProperties: s.json() },
  );
