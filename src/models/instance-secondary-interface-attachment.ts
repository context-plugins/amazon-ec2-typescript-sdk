import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusAttachingSchema, type StatusAttaching } from "./status-attaching.js";

export type InstanceSecondaryInterfaceAttachment = {
  /** The timestamp when the attachment was created. */
  attachTime?: Date;
  /** The ID of the attachment. */
  attachmentId?: string;
  /**
   * Indicates whether the secondary interface is deleted when the instance is terminated. The only
   * supported value for this field is true.
   */
  deleteOnTermination?: boolean;
  /** The device index of the secondary interface. */
  deviceIndex?: number;
  /** The attachment state. */
  status?: StatusAttaching;
  /** The index of the network card. */
  networkCardIndex?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSecondaryInterfaceAttachmentSchema: Schema<InstanceSecondaryInterfaceAttachment> =
  s.object<InstanceSecondaryInterfaceAttachment>(
    {
      attachTime: s.optional(s.dateTime()),
      attachmentId: s.optional(s.string()),
      deleteOnTermination: s.optional(s.boolean()),
      deviceIndex: s.optional(s.int()),
      status: s.optional(s.lazy(() => statusAttachingSchema)),
      networkCardIndex: s.optional(s.int()),
      _keysMap: {
        attachTime: "AttachTime",
        attachmentId: "AttachmentId",
        deleteOnTermination: "DeleteOnTermination",
        deviceIndex: "DeviceIndex",
        status: "Status",
        networkCardIndex: "NetworkCardIndex",
      },
    },
    { additionalProperties: s.json() },
  );
