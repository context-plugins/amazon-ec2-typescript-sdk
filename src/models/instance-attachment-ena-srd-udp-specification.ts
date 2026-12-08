import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceAttachmentEnaSrdUdpSpecification = {
  /**
   * Indicates whether UDP traffic to and from the instance uses ENA Express. To specify this
   * setting, you must first enable ENA Express.
   */
  enaSrdUdpEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceAttachmentEnaSrdUdpSpecificationSchema: Schema<InstanceAttachmentEnaSrdUdpSpecification> =
  s.object<InstanceAttachmentEnaSrdUdpSpecification>(
    {
      enaSrdUdpEnabled: s.optional(s.boolean()),
      _keysMap: {
        enaSrdUdpEnabled: "EnaSrdUdpEnabled",
      },
    },
    { additionalProperties: s.json() },
  );
