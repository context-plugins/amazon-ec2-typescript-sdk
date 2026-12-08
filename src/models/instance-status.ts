import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applicationStatusSummarySchema,
  type ApplicationStatusSummary,
} from "./application-status-summary.js";
import { ebsStatusSummarySchema, type EbsStatusSummary } from "./ebs-status-summary.js";
import { instanceStateSchema, type InstanceState } from "./instance-state.js";
import { instanceStatusEventSchema, type InstanceStatusEvent } from "./instance-status-event.js";
import { instanceStatusSummarySchema, type InstanceStatusSummary } from "./instance-status-summary.js";
import { operatorResponseSchema, type OperatorResponse } from "./operator-response.js";
import {
  performanceStatusSummarySchema,
  type PerformanceStatusSummary,
} from "./performance-status-summary.js";

export type InstanceStatus = {
  /** The Availability Zone of the instance. */
  availabilityZone?: string;
  /** The ID of the Availability Zone of the instance. */
  availabilityZoneId?: string;
  /** The Amazon Resource Name (ARN) of the Outpost. */
  outpostArn?: string;
  operator?: OperatorResponse;
  /** Any scheduled events associated with the instance. */
  events?: InstanceStatusEvent[];
  /** The ID of the instance. */
  instanceId?: string;
  instanceState?: InstanceState;
  instanceStatus?: InstanceStatusSummary;
  systemStatus?: InstanceStatusSummary;
  attachedEbsStatus?: EbsStatusSummary;
  applicationStatus?: ApplicationStatusSummary;
  performanceStatus?: PerformanceStatusSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceStatusSchema: Schema<InstanceStatus> = s.object<InstanceStatus>(
  {
    availabilityZone: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    outpostArn: s.optional(s.string()),
    operator: s.optional(s.lazy(() => operatorResponseSchema)),
    events: s.optional(s.array(s.lazy(() => instanceStatusEventSchema))),
    instanceId: s.optional(s.string()),
    instanceState: s.optional(s.lazy(() => instanceStateSchema)),
    instanceStatus: s.optional(s.lazy(() => instanceStatusSummarySchema)),
    systemStatus: s.optional(s.lazy(() => instanceStatusSummarySchema)),
    attachedEbsStatus: s.optional(s.lazy(() => ebsStatusSummarySchema)),
    applicationStatus: s.optional(s.lazy(() => applicationStatusSummarySchema)),
    performanceStatus: s.optional(s.lazy(() => performanceStatusSummarySchema)),
    _keysMap: {
      availabilityZone: "AvailabilityZone",
      availabilityZoneId: "AvailabilityZoneId",
      outpostArn: "OutpostArn",
      operator: "Operator",
      events: "Events",
      instanceId: "InstanceId",
      instanceState: "InstanceState",
      instanceStatus: "InstanceStatus",
      systemStatus: "SystemStatus",
      attachedEbsStatus: "AttachedEbsStatus",
      applicationStatus: "ApplicationStatus",
      performanceStatus: "PerformanceStatus",
    },
  },
  { additionalProperties: s.json() },
);
