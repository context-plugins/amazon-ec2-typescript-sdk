import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HealthCheckPathDestinationRequestObject = {
  /** The ID of the subnet for the destination. */
  subnetId?: string;
  /** The ID of the security group for the destination. */
  securityGroupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const healthCheckPathDestinationRequestObjectSchema: Schema<HealthCheckPathDestinationRequestObject> =
  s.object<HealthCheckPathDestinationRequestObject>(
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
