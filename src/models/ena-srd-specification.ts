import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enaSrdUdpSpecificationSchema, type EnaSrdUdpSpecification } from "./ena-srd-udp-specification.js";

export type EnaSrdSpecification = {
  /** Indicates whether ENA Express is enabled for the network interface. */
  enaSrdEnabled?: boolean;
  enaSrdUdpSpecification?: EnaSrdUdpSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enaSrdSpecificationSchema: Schema<EnaSrdSpecification> = s.object<EnaSrdSpecification>(
  {
    enaSrdEnabled: s.optional(s.boolean()),
    enaSrdUdpSpecification: s.optional(s.lazy(() => enaSrdUdpSpecificationSchema)),
    _keysMap: {
      enaSrdEnabled: "EnaSrdEnabled",
      enaSrdUdpSpecification: "EnaSrdUdpSpecification",
    },
  },
  { additionalProperties: s.json() },
);
