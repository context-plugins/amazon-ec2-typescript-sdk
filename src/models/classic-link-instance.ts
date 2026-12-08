import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupIdentifierSchema, type GroupIdentifier } from "./group-identifier.js";
import { tagSchema, type Tag } from "./tag.js";

export type ClassicLinkInstance = {
  /** The security groups. */
  groups?: GroupIdentifier[];
  /** The ID of the instance. */
  instanceId?: string;
  /** Any tags assigned to the instance. */
  tags?: Tag[];
  /** The ID of the VPC. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const classicLinkInstanceSchema: Schema<ClassicLinkInstance> = s.object<ClassicLinkInstance>(
  {
    groups: s.optional(s.array(s.lazy(() => groupIdentifierSchema))),
    instanceId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    vpcId: s.optional(s.string()),
    _keysMap: {
      groups: "Groups",
      instanceId: "InstanceId",
      tags: "Tags",
      vpcId: "VpcId",
    },
  },
  { additionalProperties: s.json() },
);
