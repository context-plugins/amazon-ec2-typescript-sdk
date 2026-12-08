import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkInsightsPathSchema, type NetworkInsightsPath } from "./network-insights-path.js";

export type CreateNetworkInsightsPathResult = {
  networkInsightsPath?: NetworkInsightsPath;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNetworkInsightsPathResultSchema: Schema<CreateNetworkInsightsPathResult> =
  s.object<CreateNetworkInsightsPathResult>(
    {
      networkInsightsPath: s.optional(s.lazy(() => networkInsightsPathSchema)),
      _keysMap: {
        networkInsightsPath: "NetworkInsightsPath",
      },
    },
    { additionalProperties: s.json() },
  );
