import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonElasticComputeCloudInstancesApiSchema,
  type CodeAmazonElasticComputeCloudInstancesApi,
} from "./code-amazon-elastic-compute-cloud-instances-api.js";

export type InstanceStatusEvent = {
  /** The ID of the event. */
  instanceEventId?: string;
  /** The event code. */
  code?: CodeAmazonElasticComputeCloudInstancesApi;
  /**
   * A description of the event. After a scheduled event is completed, it can still be described for
   * up to a week. If the event has been completed, this description starts with the following text:
   * [Completed].
   */
  description?: string;
  /** The latest scheduled end time for the event. */
  notAfter?: Date;
  /** The earliest scheduled start time for the event. */
  notBefore?: Date;
  /** The deadline for starting the event. */
  notBeforeDeadline?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceStatusEventSchema: Schema<InstanceStatusEvent> = s.object<InstanceStatusEvent>(
  {
    instanceEventId: s.optional(s.string()),
    code: s.optional(s.lazy(() => codeAmazonElasticComputeCloudInstancesApiSchema)),
    description: s.optional(s.string()),
    notAfter: s.optional(s.dateTime()),
    notBefore: s.optional(s.dateTime()),
    notBeforeDeadline: s.optional(s.dateTime()),
    _keysMap: {
      instanceEventId: "InstanceEventId",
      code: "Code",
      description: "Description",
      notAfter: "NotAfter",
      notBefore: "NotBefore",
      notBeforeDeadline: "NotBeforeDeadline",
    },
  },
  { additionalProperties: s.json() },
);
