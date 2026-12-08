import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceAttachmentEnaSrdUdpSpecificationSchema,
  type InstanceAttachmentEnaSrdUdpSpecification,
} from "./instance-attachment-ena-srd-udp-specification.js";

export type InstanceAttachmentEnaSrdSpecification = {
  /** Indicates whether ENA Express is enabled for the network interface. */
  enaSrdEnabled?: boolean;
  enaSrdUdpSpecification?: InstanceAttachmentEnaSrdUdpSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceAttachmentEnaSrdSpecificationSchema: Schema<InstanceAttachmentEnaSrdSpecification> =
  s.object<InstanceAttachmentEnaSrdSpecification>(
    {
      enaSrdEnabled: s.optional(s.boolean()),
      enaSrdUdpSpecification: s.optional(s.lazy(() => instanceAttachmentEnaSrdUdpSpecificationSchema)),
      _keysMap: {
        enaSrdEnabled: "EnaSrdEnabled",
        enaSrdUdpSpecification: "EnaSrdUdpSpecification",
      },
    },
    { additionalProperties: s.json() },
  );
