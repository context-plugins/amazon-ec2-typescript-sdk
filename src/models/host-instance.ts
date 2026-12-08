import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HostInstance = {
  /** The ID of instance that is running on the Dedicated Host. */
  instanceId?: string;
  /** The instance type (for example, m3.medium) of the running instance. */
  instanceType?: string;
  /** The ID of the Amazon Web Services account that owns the instance. */
  ownerId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostInstanceSchema: Schema<HostInstance> = s.object<HostInstance>(
  {
    instanceId: s.optional(s.string()),
    instanceType: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    _keysMap: {
      instanceId: "InstanceId",
      instanceType: "InstanceType",
      ownerId: "OwnerId",
    },
  },
  { additionalProperties: s.json() },
);
