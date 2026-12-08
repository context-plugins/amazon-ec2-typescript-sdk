import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunScheduledInstancesResult = {
  /** The IDs of the newly launched instances. */
  instanceIdSet?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runScheduledInstancesResultSchema: Schema<RunScheduledInstancesResult> =
  s.object<RunScheduledInstancesResult>(
    {
      instanceIdSet: s.optional(s.array(s.string())),
      _keysMap: {
        instanceIdSet: "InstanceIdSet",
      },
    },
    { additionalProperties: s.json() },
  );
