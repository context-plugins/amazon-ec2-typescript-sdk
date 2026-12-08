import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClassicLinkDnsSupport = {
  /** Indicates whether ClassicLink DNS support is enabled for the VPC. */
  classicLinkDnsSupported?: boolean;
  /** The ID of the VPC. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const classicLinkDnsSupportSchema: Schema<ClassicLinkDnsSupport> = s.object<ClassicLinkDnsSupport>(
  {
    classicLinkDnsSupported: s.optional(s.boolean()),
    vpcId: s.optional(s.string()),
    _keysMap: {
      classicLinkDnsSupported: "ClassicLinkDnsSupported",
      vpcId: "VpcId",
    },
  },
  { additionalProperties: s.json() },
);
