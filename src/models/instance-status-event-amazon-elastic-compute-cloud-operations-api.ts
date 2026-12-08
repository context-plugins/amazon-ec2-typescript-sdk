import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeInstanceStatusEventSchema, type CodeInstanceStatusEvent } from "./code-instance-status-event.js";

export type InstanceStatusEventAmazonElasticComputeCloudOperationsApi = {
  /** The ID of the event. */
  instanceEventId?: string;
  /** The event code. */
  code?: CodeInstanceStatusEvent;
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

export const instanceStatusEventAmazonElasticComputeCloudOperationsApiSchema: Schema<InstanceStatusEventAmazonElasticComputeCloudOperationsApi> =
  s.object<InstanceStatusEventAmazonElasticComputeCloudOperationsApi>(
    {
      instanceEventId: s.optional(s.string()),
      code: s.optional(s.lazy(() => codeInstanceStatusEventSchema)),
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
