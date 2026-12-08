import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { registeredInstanceSchema, type RegisteredInstance } from "./registered-instance.js";

export type DisableInstanceSqlHaStandbyDetectionsResult = {
  /**
   * Information about the instances that were disabled from SQL Server High Availability standby
   * detection monitoring.
   */
  instances?: RegisteredInstance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableInstanceSqlHaStandbyDetectionsResultSchema: Schema<DisableInstanceSqlHaStandbyDetectionsResult> =
  s.object<DisableInstanceSqlHaStandbyDetectionsResult>(
    {
      instances: s.optional(s.array(s.lazy(() => registeredInstanceSchema))),
      _keysMap: {
        instances: "Instances",
      },
    },
    { additionalProperties: s.json() },
  );
