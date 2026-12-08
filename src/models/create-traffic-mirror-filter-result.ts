import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trafficMirrorFilterSchema, type TrafficMirrorFilter } from "./traffic-mirror-filter.js";

export type CreateTrafficMirrorFilterResult = {
  trafficMirrorFilter?: TrafficMirrorFilter;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see How to ensure idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTrafficMirrorFilterResultSchema: Schema<CreateTrafficMirrorFilterResult> =
  s.object<CreateTrafficMirrorFilterResult>(
    {
      trafficMirrorFilter: s.optional(s.lazy(() => trafficMirrorFilterSchema)),
      clientToken: s.optional(s.string()),
      _keysMap: {
        trafficMirrorFilter: "TrafficMirrorFilter",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
