import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameEbsStatusDetailsSchema, type NameEbsStatusDetails } from "./name-ebs-status-details.js";
import { statusEbsStatusDetailsSchema, type StatusEbsStatusDetails } from "./status-ebs-status-details.js";

export type EbsStatusDetails = {
  /** The date and time when the attached EBS status check failed. */
  impairedSince?: Date;
  /** The name of the attached EBS status check. */
  name?: NameEbsStatusDetails;
  /** The result of the attached EBS status check. */
  status?: StatusEbsStatusDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsStatusDetailsSchema: Schema<EbsStatusDetails> = s.object<EbsStatusDetails>(
  {
    impairedSince: s.optional(s.dateTime()),
    name: s.optional(s.lazy(() => nameEbsStatusDetailsSchema)),
    status: s.optional(s.lazy(() => statusEbsStatusDetailsSchema)),
    _keysMap: {
      impairedSince: "ImpairedSince",
      name: "Name",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
