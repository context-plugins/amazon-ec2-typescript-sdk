import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameInstanceStatusDetailsSchema,
  type NameInstanceStatusDetails,
} from "./name-instance-status-details.js";
import {
  statusInstanceStatusDetailsSchema,
  type StatusInstanceStatusDetails,
} from "./status-instance-status-details.js";

export type InstanceStatusDetails = {
  /**
   * The time when a status check failed. For an instance that was launched and impaired, this is
   * the time when the instance was launched.
   */
  impairedSince?: Date;
  /** The type of instance status. */
  name?: NameInstanceStatusDetails;
  /** The status. */
  status?: StatusInstanceStatusDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceStatusDetailsSchema: Schema<InstanceStatusDetails> = s.object<InstanceStatusDetails>(
  {
    impairedSince: s.optional(s.dateTime()),
    name: s.optional(s.lazy(() => nameInstanceStatusDetailsSchema)),
    status: s.optional(s.lazy(() => statusInstanceStatusDetailsSchema)),
    _keysMap: {
      impairedSince: "ImpairedSince",
      name: "Name",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
