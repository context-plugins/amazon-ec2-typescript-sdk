import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameVolumeStatusDetailsSchema, type NameVolumeStatusDetails } from "./name-volume-status-details.js";

export type VolumeStatusDetails = {
  /**
   * The name of the volume status. io-enabled - Indicates the volume I/O status. For more
   * information, see Amazon EBS volume status checks. io-performance - Indicates the volume
   * performance status. For more information, see Amazon EBS volume status checks.
   * initialization-state - Indicates the status of the volume initialization process. For more
   * information, see Initialize Amazon EBS volumes.
   */
  name?: NameVolumeStatusDetails;
  /** The intended status of the volume status. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeStatusDetailsSchema: Schema<VolumeStatusDetails> = s.object<VolumeStatusDetails>(
  {
    name: s.optional(s.lazy(() => nameVolumeStatusDetailsSchema)),
    status: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
