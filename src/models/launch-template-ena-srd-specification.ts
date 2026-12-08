import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  launchTemplateEnaSrdUdpSpecificationSchema,
  type LaunchTemplateEnaSrdUdpSpecification,
} from "./launch-template-ena-srd-udp-specification.js";

export type LaunchTemplateEnaSrdSpecification = {
  /** Indicates whether ENA Express is enabled for the network interface. */
  enaSrdEnabled?: boolean;
  enaSrdUdpSpecification?: LaunchTemplateEnaSrdUdpSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateEnaSrdSpecificationSchema: Schema<LaunchTemplateEnaSrdSpecification> =
  s.object<LaunchTemplateEnaSrdSpecification>(
    {
      enaSrdEnabled: s.optional(s.boolean()),
      enaSrdUdpSpecification: s.optional(s.lazy(() => launchTemplateEnaSrdUdpSpecificationSchema)),
      _keysMap: {
        enaSrdEnabled: "EnaSrdEnabled",
        enaSrdUdpSpecification: "EnaSrdUdpSpecification",
      },
    },
    { additionalProperties: s.json() },
  );
