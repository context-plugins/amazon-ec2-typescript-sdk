import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkInterfaceAttachmentChanges = {
  /** The default number of the ENA queues. */
  defaultEnaQueueCount?: boolean;
  /** The number of ENA queues to be created with the instance. */
  enaQueueCount?: number;
  /** The ID of the network interface attachment. */
  attachmentId?: string;
  /** Indicates whether the network interface is deleted when the instance is terminated. */
  deleteOnTermination?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInterfaceAttachmentChangesSchema: Schema<NetworkInterfaceAttachmentChanges> =
  s.object<NetworkInterfaceAttachmentChanges>(
    {
      defaultEnaQueueCount: s.optional(s.boolean()),
      enaQueueCount: s.optional(s.int()),
      attachmentId: s.optional(s.string()),
      deleteOnTermination: s.optional(s.boolean()),
      _keysMap: {
        defaultEnaQueueCount: "DefaultEnaQueueCount",
        enaQueueCount: "EnaQueueCount",
        attachmentId: "AttachmentId",
        deleteOnTermination: "DeleteOnTermination",
      },
    },
    { additionalProperties: s.json() },
  );
