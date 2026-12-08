import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateVolumeAttachmentSchema, type StateVolumeAttachment } from "./state-volume-attachment.js";

export type VolumeAttachment = {
  /** Indicates whether the EBS volume is deleted on instance termination. */
  deleteOnTermination?: boolean;
  /** The ARN of the Amazon Web Services-managed resource to which the volume is attached. */
  associatedResource?: string;
  /**
   * The service principal of the Amazon Web Services service that owns the underlying resource to
   * which the volume is attached. This parameter is returned only for volumes that are attached to
   * Amazon Web Services-managed resources.
   */
  instanceOwningService?: string;
  /**
   * The index of the EBS card. Some instance types support multiple EBS cards. The default EBS card
   * index is 0.
   */
  ebsCardIndex?: number;
  /** The ID of the volume. */
  volumeId?: string;
  /**
   * The ID of the instance. If the volume is attached to an Amazon Web Services-managed resource,
   * this parameter returns null.
   */
  instanceId?: string;
  /**
   * The device name. If the volume is attached to an Amazon Web Services-managed resource, this
   * parameter returns null.
   */
  device?: string;
  /** The attachment state of the volume. */
  state?: StateVolumeAttachment;
  /** The time stamp when the attachment initiated. */
  attachTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeAttachmentSchema: Schema<VolumeAttachment> = s.object<VolumeAttachment>(
  {
    deleteOnTermination: s.optional(s.boolean()),
    associatedResource: s.optional(s.string()),
    instanceOwningService: s.optional(s.string()),
    ebsCardIndex: s.optional(s.int()),
    volumeId: s.optional(s.string()),
    instanceId: s.optional(s.string()),
    device: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateVolumeAttachmentSchema)),
    attachTime: s.optional(s.dateTime()),
    _keysMap: {
      deleteOnTermination: "DeleteOnTermination",
      associatedResource: "AssociatedResource",
      instanceOwningService: "InstanceOwningService",
      ebsCardIndex: "EbsCardIndex",
      volumeId: "VolumeId",
      instanceId: "InstanceId",
      device: "Device",
      state: "State",
      attachTime: "AttachTime",
    },
  },
  { additionalProperties: s.json() },
);
