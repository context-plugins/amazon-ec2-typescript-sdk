import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HealthCheckPathSourceResponseObject = {
  /** The ID of the subnet for the source. */
  subnetId?: string;
  /** The ID of the security group for the source. */
  securityGroupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const healthCheckPathSourceResponseObjectSchema: Schema<HealthCheckPathSourceResponseObject> =
  s.object<HealthCheckPathSourceResponseObject>(
    {
      subnetId: s.optional(s.string()),
      securityGroupId: s.optional(s.string()),
      _keysMap: {
        subnetId: "SubnetId",
        securityGroupId: "SecurityGroupId",
      },
    },
    { additionalProperties: s.json() },
  );
