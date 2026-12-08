import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionEnableVpcClassicLinkDnsSupportRequest = {
  /** @default "EnableVpcClassicLinkDnsSupport" */
  action?: "EnableVpcClassicLinkDnsSupport";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the VPC. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionEnableVpcClassicLinkDnsSupportRequestSchema: Schema<ActionEnableVpcClassicLinkDnsSupportRequest> =
  s.object<ActionEnableVpcClassicLinkDnsSupportRequest>(
    {
      action: s.defaulted(s.literal("EnableVpcClassicLinkDnsSupport"), "EnableVpcClassicLinkDnsSupport"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      vpcId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        vpcId: "VpcId",
      },
    },
    { additionalProperties: s.json() },
  );
