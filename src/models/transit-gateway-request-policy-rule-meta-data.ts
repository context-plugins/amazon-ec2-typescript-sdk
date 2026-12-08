import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransitGatewayRequestPolicyRuleMetaData = {
  /** The key of the metadata pair for the policy rule. */
  metaDataKey?: string;
  /** The value of the metadata pair for the policy rule. */
  metaDataValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayRequestPolicyRuleMetaDataSchema: Schema<TransitGatewayRequestPolicyRuleMetaData> =
  s.object<TransitGatewayRequestPolicyRuleMetaData>(
    {
      metaDataKey: s.optional(s.string()),
      metaDataValue: s.optional(s.string()),
      _keysMap: {
        metaDataKey: "MetaDataKey",
        metaDataValue: "MetaDataValue",
      },
    },
    { additionalProperties: s.json() },
  );
