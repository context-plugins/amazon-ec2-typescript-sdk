import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorResponseSchema, type OperatorResponse } from "./operator-response.js";
import {
  statusAmazonElasticComputeCloudInstanceAttributeApiSchema,
  type StatusAmazonElasticComputeCloudInstanceAttributeApi,
} from "./status-amazon-elastic-compute-cloud-instance-attribute-api.js";

export type EbsInstanceBlockDevice = {
  /** The time stamp when the attachment initiated. */
  attachTime?: Date;
  /** Indicates whether the volume is deleted on instance termination. */
  deleteOnTermination?: boolean;
  /** The attachment state. */
  status?: StatusAmazonElasticComputeCloudInstanceAttributeApi;
  /** The ID of the EBS volume. */
  volumeId?: string;
  /** The ARN of the Amazon Web Services-managed resource to which the volume is attached. */
  associatedResource?: string;
  /**
   * The ID of the Amazon Web Services account that owns the volume. This parameter is returned only
   * for volumes that are attached to Amazon Web Services-managed resources.
   */
  volumeOwnerId?: string;
  operator?: OperatorResponse;
  /**
   * The index of the EBS card. Some instance types support multiple EBS cards. The default EBS card
   * index is 0.
   */
  ebsCardIndex?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsInstanceBlockDeviceSchema: Schema<EbsInstanceBlockDevice> = s.object<EbsInstanceBlockDevice>(
  {
    attachTime: s.optional(s.dateTime()),
    deleteOnTermination: s.optional(s.boolean()),
    status: s.optional(s.lazy(() => statusAmazonElasticComputeCloudInstanceAttributeApiSchema)),
    volumeId: s.optional(s.string()),
    associatedResource: s.optional(s.string()),
    volumeOwnerId: s.optional(s.string()),
    operator: s.optional(s.lazy(() => operatorResponseSchema)),
    ebsCardIndex: s.optional(s.int()),
    _keysMap: {
      attachTime: "AttachTime",
      deleteOnTermination: "DeleteOnTermination",
      status: "Status",
      volumeId: "VolumeId",
      associatedResource: "AssociatedResource",
      volumeOwnerId: "VolumeOwnerId",
      operator: "Operator",
      ebsCardIndex: "EbsCardIndex",
    },
  },
  { additionalProperties: s.json() },
);
