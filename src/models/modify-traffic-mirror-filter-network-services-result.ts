import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trafficMirrorFilterSchema, type TrafficMirrorFilter } from "./traffic-mirror-filter.js";

export type ModifyTrafficMirrorFilterNetworkServicesResult = {
  trafficMirrorFilter?: TrafficMirrorFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyTrafficMirrorFilterNetworkServicesResultSchema: Schema<ModifyTrafficMirrorFilterNetworkServicesResult> =
  s.object<ModifyTrafficMirrorFilterNetworkServicesResult>(
    {
      trafficMirrorFilter: s.optional(s.lazy(() => trafficMirrorFilterSchema)),
      _keysMap: {
        trafficMirrorFilter: "TrafficMirrorFilter",
      },
    },
    { additionalProperties: s.json() },
  );
