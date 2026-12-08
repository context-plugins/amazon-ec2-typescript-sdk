import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransitGatewayConfigurationInputStructure = {
  /** The ID of the Transit Gateway to associate with the Client VPN endpoint. */
  transitGatewayId?: string;
  /**
   * The Availability Zone names for the Transit Gateway association. You can specify up to the
   * maximum number of Availability Zones supported by the Transit Gateway. You cannot specify both
   * AvailabilityZones and AvailabilityZoneIds.
   */
  availabilityZones?: string[];
  /**
   * The Availability Zone IDs for the Transit Gateway association. You can specify up to the
   * maximum number of Availability Zones supported by the Transit Gateway. You cannot specify both
   * AvailabilityZones and AvailabilityZoneIds.
   */
  availabilityZoneIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayConfigurationInputStructureSchema: Schema<TransitGatewayConfigurationInputStructure> =
  s.object<TransitGatewayConfigurationInputStructure>(
    {
      transitGatewayId: s.optional(s.string()),
      availabilityZones: s.optional(s.array(s.string())),
      availabilityZoneIds: s.optional(s.array(s.string())),
      _keysMap: {
        transitGatewayId: "TransitGatewayId",
        availabilityZones: "AvailabilityZones",
        availabilityZoneIds: "AvailabilityZoneIds",
      },
    },
    { additionalProperties: s.json() },
  );
