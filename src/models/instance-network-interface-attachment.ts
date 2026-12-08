import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceAttachmentEnaSrdSpecificationSchema,
  type InstanceAttachmentEnaSrdSpecification,
} from "./instance-attachment-ena-srd-specification.js";
import { statusAttachingSchema, type StatusAttaching } from "./status-attaching.js";

export type InstanceNetworkInterfaceAttachment = {
  /** The time stamp when the attachment initiated. */
  attachTime?: Date;
  /** The ID of the network interface attachment. */
  attachmentId?: string;
  /** Indicates whether the network interface is deleted when the instance is terminated. */
  deleteOnTermination?: boolean;
  /** The index of the device on the instance for the network interface attachment. */
  deviceIndex?: number;
  /** The attachment state. */
  status?: StatusAttaching;
  /** The index of the network card. */
  networkCardIndex?: number;
  enaSrdSpecification?: InstanceAttachmentEnaSrdSpecification;
  /** The number of ENA queues created with the instance. */
  enaQueueCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceNetworkInterfaceAttachmentSchema: Schema<InstanceNetworkInterfaceAttachment> =
  s.object<InstanceNetworkInterfaceAttachment>(
    {
      attachTime: s.optional(s.dateTime()),
      attachmentId: s.optional(s.string()),
      deleteOnTermination: s.optional(s.boolean()),
      deviceIndex: s.optional(s.int()),
      status: s.optional(s.lazy(() => statusAttachingSchema)),
      networkCardIndex: s.optional(s.int()),
      enaSrdSpecification: s.optional(s.lazy(() => instanceAttachmentEnaSrdSpecificationSchema)),
      enaQueueCount: s.optional(s.int()),
      _keysMap: {
        attachTime: "AttachTime",
        attachmentId: "AttachmentId",
        deleteOnTermination: "DeleteOnTermination",
        deviceIndex: "DeviceIndex",
        status: "Status",
        networkCardIndex: "NetworkCardIndex",
        enaSrdSpecification: "EnaSrdSpecification",
        enaQueueCount: "EnaQueueCount",
      },
    },
    { additionalProperties: s.json() },
  );
