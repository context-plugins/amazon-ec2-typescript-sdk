import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteNetworkInsightsPathResult = {
  /** The ID of the path. */
  networkInsightsPathId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNetworkInsightsPathResultSchema: Schema<DeleteNetworkInsightsPathResult> =
  s.object<DeleteNetworkInsightsPathResult>(
    {
      networkInsightsPathId: s.optional(s.string()),
      _keysMap: {
        networkInsightsPathId: "NetworkInsightsPathId",
      },
    },
    { additionalProperties: s.json() },
  );
