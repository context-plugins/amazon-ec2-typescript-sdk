import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusSecondaryInterfaceAttachmentSchema,
  type StatusSecondaryInterfaceAttachment,
} from "./status-secondary-interface-attachment.js";

export type SecondaryInterfaceAttachment = {
  /** The ID of the attachment. */
  attachmentId?: string;
  /** The timestamp when the attachment was created. */
  attachTime?: Date;
  /**
   * Indicates whether the secondary interface is deleted when the instance is terminated. The only
   * supported value for this field is true.
   */
  deleteOnTermination?: boolean;
  /** The device index of the secondary interface. */
  deviceIndex?: number;
  /** The ID of the instance to which the secondary interface is attached. */
  instanceId?: string;
  /** The Amazon Web Services account ID of the owner of the instance. */
  instanceOwnerId?: string;
  /** The index of the network card. */
  networkCardIndex?: number;
  /** The attachment state. */
  status?: StatusSecondaryInterfaceAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secondaryInterfaceAttachmentSchema: Schema<SecondaryInterfaceAttachment> =
  s.object<SecondaryInterfaceAttachment>(
    {
      attachmentId: s.optional(s.string()),
      attachTime: s.optional(s.dateTime()),
      deleteOnTermination: s.optional(s.boolean()),
      deviceIndex: s.optional(s.int()),
      instanceId: s.optional(s.string()),
      instanceOwnerId: s.optional(s.string()),
      networkCardIndex: s.optional(s.int()),
      status: s.optional(s.lazy(() => statusSecondaryInterfaceAttachmentSchema)),
      _keysMap: {
        attachmentId: "AttachmentId",
        attachTime: "AttachTime",
        deleteOnTermination: "DeleteOnTermination",
        deviceIndex: "DeviceIndex",
        instanceId: "InstanceId",
        instanceOwnerId: "InstanceOwnerId",
        networkCardIndex: "NetworkCardIndex",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
