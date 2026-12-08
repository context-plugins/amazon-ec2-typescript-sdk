import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceEventWindowAssociationTargetSchema,
  type InstanceEventWindowAssociationTarget,
} from "./instance-event-window-association-target.js";
import {
  instanceEventWindowTimeRangeSchema,
  type InstanceEventWindowTimeRange,
} from "./instance-event-window-time-range.js";
import {
  stateAmazonElasticComputeCloudInstanceEventWindowApiSchema,
  type StateAmazonElasticComputeCloudInstanceEventWindowApi,
} from "./state-amazon-elastic-compute-cloud-instance-event-window-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type InstanceEventWindow = {
  /** The ID of the event window. */
  instanceEventWindowId?: string;
  /** One or more time ranges defined for the event window. */
  timeRanges?: InstanceEventWindowTimeRange[];
  /** The name of the event window. */
  name?: string;
  /** The cron expression defined for the event window. */
  cronExpression?: string;
  associationTarget?: InstanceEventWindowAssociationTarget;
  /** The current state of the event window. */
  state?: StateAmazonElasticComputeCloudInstanceEventWindowApi;
  /** The instance tags associated with the event window. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceEventWindowSchema: Schema<InstanceEventWindow> = s.object<InstanceEventWindow>(
  {
    instanceEventWindowId: s.optional(s.string()),
    timeRanges: s.optional(s.array(s.lazy(() => instanceEventWindowTimeRangeSchema))),
    name: s.optional(s.string()),
    cronExpression: s.optional(s.string()),
    associationTarget: s.optional(s.lazy(() => instanceEventWindowAssociationTargetSchema)),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudInstanceEventWindowApiSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      instanceEventWindowId: "InstanceEventWindowId",
      timeRanges: "TimeRanges",
      name: "Name",
      cronExpression: "CronExpression",
      associationTarget: "AssociationTarget",
      state: "State",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
