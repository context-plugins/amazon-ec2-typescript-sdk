import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnaSrdUdpSpecificationRequest = {
  /**
   * Indicates whether UDP traffic uses ENA Express for your instance. To ensure that UDP traffic
   * can use ENA Express when you launch an instance, you must also set EnaSrdEnabled in the
   * EnaSrdSpecificationRequest to true.
   */
  enaSrdUdpEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enaSrdUdpSpecificationRequestSchema: Schema<EnaSrdUdpSpecificationRequest> =
  s.object<EnaSrdUdpSpecificationRequest>(
    {
      enaSrdUdpEnabled: s.optional(s.boolean()),
      _keysMap: {
        enaSrdUdpEnabled: "EnaSrdUdpEnabled",
      },
    },
    { additionalProperties: s.json() },
  );
