import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  initializationStatusDetailsSchema,
  type InitializationStatusDetails,
} from "./initialization-status-details.js";
import { operatorResponseSchema, type OperatorResponse } from "./operator-response.js";
import { volumeStatusActionSchema, type VolumeStatusAction } from "./volume-status-action.js";
import {
  volumeStatusAttachmentStatusSchema,
  type VolumeStatusAttachmentStatus,
} from "./volume-status-attachment-status.js";
import { volumeStatusEventSchema, type VolumeStatusEvent } from "./volume-status-event.js";
import { volumeStatusInfoSchema, type VolumeStatusInfo } from "./volume-status-info.js";

export type VolumeStatusItem = {
  /** The details of the operation. */
  actions?: VolumeStatusAction[];
  /** The Availability Zone of the volume. */
  availabilityZone?: string;
  /** The Amazon Resource Name (ARN) of the Outpost. */
  outpostArn?: string;
  /** A list of events associated with the volume. */
  events?: VolumeStatusEvent[];
  /** The volume ID. */
  volumeId?: string;
  volumeStatus?: VolumeStatusInfo;
  /** Information about the instances to which the volume is attached. */
  attachmentStatuses?: VolumeStatusAttachmentStatus[];
  initializationStatusDetails?: InitializationStatusDetails;
  /** The ID of the Availability Zone. */
  availabilityZoneId?: string;
  operator?: OperatorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeStatusItemSchema: Schema<VolumeStatusItem> = s.object<VolumeStatusItem>(
  {
    actions: s.optional(s.array(s.lazy(() => volumeStatusActionSchema))),
    availabilityZone: s.optional(s.string()),
    outpostArn: s.optional(s.string()),
    events: s.optional(s.array(s.lazy(() => volumeStatusEventSchema))),
    volumeId: s.optional(s.string()),
    volumeStatus: s.optional(s.lazy(() => volumeStatusInfoSchema)),
    attachmentStatuses: s.optional(s.array(s.lazy(() => volumeStatusAttachmentStatusSchema))),
    initializationStatusDetails: s.optional(s.lazy(() => initializationStatusDetailsSchema)),
    availabilityZoneId: s.optional(s.string()),
    operator: s.optional(s.lazy(() => operatorResponseSchema)),
    _keysMap: {
      actions: "Actions",
      availabilityZone: "AvailabilityZone",
      outpostArn: "OutpostArn",
      events: "Events",
      volumeId: "VolumeId",
      volumeStatus: "VolumeStatus",
      attachmentStatuses: "AttachmentStatuses",
      initializationStatusDetails: "InitializationStatusDetails",
      availabilityZoneId: "AvailabilityZoneId",
      operator: "Operator",
    },
  },
  { additionalProperties: s.json() },
);
