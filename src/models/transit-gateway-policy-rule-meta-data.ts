import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransitGatewayPolicyRuleMetaData = {
  /** The key name for the transit gateway policy rule meta data tag. */
  metaDataKey?: string;
  /** The value of the key for the transit gateway policy rule meta data tag. */
  metaDataValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayPolicyRuleMetaDataSchema: Schema<TransitGatewayPolicyRuleMetaData> =
  s.object<TransitGatewayPolicyRuleMetaData>(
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
