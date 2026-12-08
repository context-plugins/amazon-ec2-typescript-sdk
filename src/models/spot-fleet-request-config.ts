import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  activityStatusAmazonElasticComputeCloudSpotFleetRequestApiSchema,
  type ActivityStatusAmazonElasticComputeCloudSpotFleetRequestApi,
} from "./activity-status-amazon-elastic-compute-cloud-spot-fleet-request-api.js";
import {
  spotFleetRequestConfigDataAmazonElasticComputeCloudSpotFleetRequestApiSchema,
  type SpotFleetRequestConfigDataAmazonElasticComputeCloudSpotFleetRequestApi,
} from "./spot-fleet-request-config-data-amazon-elastic-compute-cloud-spot-fleet-request-api.js";
import { spotFleetRequestStateSchema, type SpotFleetRequestState } from "./spot-fleet-request-state.js";
import { tagSchema, type Tag } from "./tag.js";

export type SpotFleetRequestConfig = {
  /**
   * The progress of the Spot Fleet request. If there is an error, the status is error. After all
   * requests are placed, the status is pending_fulfillment. If the size of the fleet is equal to or
   * greater than its target capacity, the status is fulfilled. If the size of the fleet is
   * decreased, the status is pending_termination while Spot Instances are terminating.
   */
  activityStatus?: ActivityStatusAmazonElasticComputeCloudSpotFleetRequestApi;
  /** The creation date and time of the request. */
  createTime?: Date;
  spotFleetRequestConfig?: SpotFleetRequestConfigDataAmazonElasticComputeCloudSpotFleetRequestApi;
  /** The ID of the Spot Fleet request. */
  spotFleetRequestId?: string;
  /** The state of the Spot Fleet request. */
  spotFleetRequestState?: SpotFleetRequestState;
  /** The tags for a Spot Fleet resource. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotFleetRequestConfigSchema: Schema<SpotFleetRequestConfig> = s.object<SpotFleetRequestConfig>(
  {
    activityStatus: s.optional(
      s.lazy(() => activityStatusAmazonElasticComputeCloudSpotFleetRequestApiSchema),
    ),
    createTime: s.optional(s.dateTime()),
    spotFleetRequestConfig: s.optional(
      s.lazy(() => spotFleetRequestConfigDataAmazonElasticComputeCloudSpotFleetRequestApiSchema),
    ),
    spotFleetRequestId: s.optional(s.string()),
    spotFleetRequestState: s.optional(s.lazy(() => spotFleetRequestStateSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      activityStatus: "ActivityStatus",
      createTime: "CreateTime",
      spotFleetRequestConfig: "SpotFleetRequestConfig",
      spotFleetRequestId: "SpotFleetRequestId",
      spotFleetRequestState: "SpotFleetRequestState",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
