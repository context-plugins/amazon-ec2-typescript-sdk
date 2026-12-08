import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudInstanceEventWindowApiSchema,
  type StateAmazonElasticComputeCloudInstanceEventWindowApi,
} from "./state-amazon-elastic-compute-cloud-instance-event-window-api.js";

export type InstanceEventWindowStateChange = {
  /** The ID of the event window. */
  instanceEventWindowId?: string;
  /** The current state of the event window. */
  state?: StateAmazonElasticComputeCloudInstanceEventWindowApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceEventWindowStateChangeSchema: Schema<InstanceEventWindowStateChange> =
  s.object<InstanceEventWindowStateChange>(
    {
      instanceEventWindowId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudInstanceEventWindowApiSchema)),
      _keysMap: {
        instanceEventWindowId: "InstanceEventWindowId",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
