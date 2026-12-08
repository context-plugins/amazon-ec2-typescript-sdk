import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrafficMirrorPortRangeRequest = {
  /** The first port in the Traffic Mirror port range. This applies to the TCP and UDP protocols. */
  fromPort?: number;
  /** The last port in the Traffic Mirror port range. This applies to the TCP and UDP protocols. */
  toPort?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficMirrorPortRangeRequestSchema: Schema<TrafficMirrorPortRangeRequest> =
  s.object<TrafficMirrorPortRangeRequest>(
    {
      fromPort: s.optional(s.int()),
      toPort: s.optional(s.int()),
      _keysMap: {
        fromPort: "FromPort",
        toPort: "ToPort",
      },
    },
    { additionalProperties: s.json() },
  );
