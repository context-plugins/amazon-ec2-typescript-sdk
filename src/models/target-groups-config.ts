import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetGroupSchema, type TargetGroup } from "./target-group.js";

export type TargetGroupsConfig = {
  /** One or more target groups. */
  targetGroups?: TargetGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetGroupsConfigSchema: Schema<TargetGroupsConfig> = s.object<TargetGroupsConfig>(
  {
    targetGroups: s.optional(s.array(s.lazy(() => targetGroupSchema))),
    _keysMap: {
      targetGroups: "TargetGroups",
    },
  },
  { additionalProperties: s.json() },
);
