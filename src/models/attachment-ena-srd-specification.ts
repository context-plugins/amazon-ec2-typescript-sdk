import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attachmentEnaSrdUdpSpecificationSchema,
  type AttachmentEnaSrdUdpSpecification,
} from "./attachment-ena-srd-udp-specification.js";

export type AttachmentEnaSrdSpecification = {
  /** Indicates whether ENA Express is enabled for the network interface. */
  enaSrdEnabled?: boolean;
  enaSrdUdpSpecification?: AttachmentEnaSrdUdpSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachmentEnaSrdSpecificationSchema: Schema<AttachmentEnaSrdSpecification> =
  s.object<AttachmentEnaSrdSpecification>(
    {
      enaSrdEnabled: s.optional(s.boolean()),
      enaSrdUdpSpecification: s.optional(s.lazy(() => attachmentEnaSrdUdpSpecificationSchema)),
      _keysMap: {
        enaSrdEnabled: "EnaSrdEnabled",
        enaSrdUdpSpecification: "EnaSrdUdpSpecification",
      },
    },
    { additionalProperties: s.json() },
  );
