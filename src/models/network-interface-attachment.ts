import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attachmentEnaSrdSpecificationSchema,
  type AttachmentEnaSrdSpecification,
} from "./attachment-ena-srd-specification.js";
import {
  statusAmazonElasticComputeCloudInstanceAttributeApiSchema,
  type StatusAmazonElasticComputeCloudInstanceAttributeApi,
} from "./status-amazon-elastic-compute-cloud-instance-attribute-api.js";

export type NetworkInterfaceAttachment = {
  /** The timestamp indicating when the attachment initiated. */
  attachTime?: Date;
  /** The ID of the network interface attachment. */
  attachmentId?: string;
  /** Indicates whether the network interface is deleted when the instance is terminated. */
  deleteOnTermination?: boolean;
  /** The device index of the network interface attachment on the instance. */
  deviceIndex?: number;
  /** The index of the network card. */
  networkCardIndex?: number;
  /** The ID of the instance. */
  instanceId?: string;
  /** The Amazon Web Services account ID of the owner of the instance. */
  instanceOwnerId?: string;
  /** The attachment state. */
  status?: StatusAmazonElasticComputeCloudInstanceAttributeApi;
  enaSrdSpecification?: AttachmentEnaSrdSpecification;
  /** The number of ENA queues created with the instance. */
  enaQueueCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInterfaceAttachmentSchema: Schema<NetworkInterfaceAttachment> =
  s.object<NetworkInterfaceAttachment>(
    {
      attachTime: s.optional(s.dateTime()),
      attachmentId: s.optional(s.string()),
      deleteOnTermination: s.optional(s.boolean()),
      deviceIndex: s.optional(s.int()),
      networkCardIndex: s.optional(s.int()),
      instanceId: s.optional(s.string()),
      instanceOwnerId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAmazonElasticComputeCloudInstanceAttributeApiSchema)),
      enaSrdSpecification: s.optional(s.lazy(() => attachmentEnaSrdSpecificationSchema)),
      enaQueueCount: s.optional(s.int()),
      _keysMap: {
        attachTime: "AttachTime",
        attachmentId: "AttachmentId",
        deleteOnTermination: "DeleteOnTermination",
        deviceIndex: "DeviceIndex",
        networkCardIndex: "NetworkCardIndex",
        instanceId: "InstanceId",
        instanceOwnerId: "InstanceOwnerId",
        status: "Status",
        enaSrdSpecification: "EnaSrdSpecification",
        enaQueueCount: "EnaQueueCount",
      },
    },
    { additionalProperties: s.json() },
  );
