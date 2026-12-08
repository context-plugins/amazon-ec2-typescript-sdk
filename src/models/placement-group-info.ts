import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { supportedStrategySchema, type SupportedStrategy } from "./supported-strategy.js";

export type PlacementGroupInfo = {
  /** The supported placement group types. */
  supportedStrategies?: SupportedStrategy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const placementGroupInfoSchema: Schema<PlacementGroupInfo> = s.object<PlacementGroupInfo>(
  {
    supportedStrategies: s.optional(s.array(s.lazy(() => supportedStrategySchema))),
    _keysMap: {
      supportedStrategies: "SupportedStrategies",
    },
  },
  { additionalProperties: s.json() },
);
