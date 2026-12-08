import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enaSrdUdpSpecificationRequestSchema,
  type EnaSrdUdpSpecificationRequest,
} from "./ena-srd-udp-specification-request.js";

export type EnaSrdSpecificationRequest = {
  /**
   * Specifies whether ENA Express is enabled for the network interface when you launch an instance.
   */
  enaSrdEnabled?: boolean;
  enaSrdUdpSpecification?: EnaSrdUdpSpecificationRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enaSrdSpecificationRequestSchema: Schema<EnaSrdSpecificationRequest> =
  s.object<EnaSrdSpecificationRequest>(
    {
      enaSrdEnabled: s.optional(s.boolean()),
      enaSrdUdpSpecification: s.optional(s.lazy(() => enaSrdUdpSpecificationRequestSchema)),
      _keysMap: {
        enaSrdEnabled: "EnaSrdEnabled",
        enaSrdUdpSpecification: "EnaSrdUdpSpecification",
      },
    },
    { additionalProperties: s.json() },
  );
