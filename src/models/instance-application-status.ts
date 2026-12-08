import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationStatusSchema, type ApplicationStatus } from "./application-status.js";
import { tagSchema, type Tag } from "./tag.js";

export type InstanceApplicationStatus = {
  /** The ID of the instance. */
  instanceId?: string;
  /** The Availability Zone of the instance. */
  availabilityZone?: string;
  /** The ID of the Availability Zone of the instance. */
  availabilityZoneId?: string;
  applicationStatus?: ApplicationStatus;
  /** The tags assigned to the instance. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceApplicationStatusSchema: Schema<InstanceApplicationStatus> =
  s.object<InstanceApplicationStatus>(
    {
      instanceId: s.optional(s.string()),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      applicationStatus: s.optional(s.lazy(() => applicationStatusSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        instanceId: "InstanceId",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        applicationStatus: "ApplicationStatus",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
