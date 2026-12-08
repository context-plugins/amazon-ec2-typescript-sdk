import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateSecurityGroupResult = {
  /** The ID of the security group. */
  groupId?: string;
  /** The tags assigned to the security group. */
  tags?: Tag[];
  /** The security group ARN. */
  securityGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSecurityGroupResultSchema: Schema<CreateSecurityGroupResult> =
  s.object<CreateSecurityGroupResult>(
    {
      groupId: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      securityGroupArn: s.optional(s.string()),
      _keysMap: {
        groupId: "GroupId",
        tags: "Tags",
        securityGroupArn: "SecurityGroupArn",
      },
    },
    { additionalProperties: s.json() },
  );
