import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EbsInstanceBlockDeviceSpecification = {
  /** The ID of the EBS volume. */
  volumeId?: string;
  /** Indicates whether the volume is deleted on instance termination. */
  deleteOnTermination?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsInstanceBlockDeviceSpecificationSchema: Schema<EbsInstanceBlockDeviceSpecification> =
  s.object<EbsInstanceBlockDeviceSpecification>(
    {
      volumeId: s.optional(s.string()),
      deleteOnTermination: s.optional(s.boolean()),
      _keysMap: {
        volumeId: "VolumeId",
        deleteOnTermination: "DeleteOnTermination",
      },
    },
    { additionalProperties: s.json() },
  );
