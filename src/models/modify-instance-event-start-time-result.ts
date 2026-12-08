import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceStatusEventAmazonElasticComputeCloudOperationsApiSchema,
  type InstanceStatusEventAmazonElasticComputeCloudOperationsApi,
} from "./instance-status-event-amazon-elastic-compute-cloud-operations-api.js";

export type ModifyInstanceEventStartTimeResult = {
  event?: InstanceStatusEventAmazonElasticComputeCloudOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyInstanceEventStartTimeResultSchema: Schema<ModifyInstanceEventStartTimeResult> =
  s.object<ModifyInstanceEventStartTimeResult>(
    {
      event: s.optional(s.lazy(() => instanceStatusEventAmazonElasticComputeCloudOperationsApiSchema)),
      _keysMap: {
        event: "Event",
      },
    },
    { additionalProperties: s.json() },
  );
