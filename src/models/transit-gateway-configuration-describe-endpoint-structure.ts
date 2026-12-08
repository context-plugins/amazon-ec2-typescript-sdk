import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransitGatewayConfigurationDescribeEndpointStructure = {
  /** The ID of the Transit Gateway. */
  transitGatewayId?: string;
  /** The ID of the Transit Gateway attachment. */
  transitGatewayAttachmentId?: string;
  /** The Availability Zone names for the Transit Gateway association. */
  availabilityZones?: string[];
  /** The Availability Zone IDs for the Transit Gateway association. */
  availabilityZoneIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayConfigurationDescribeEndpointStructureSchema: Schema<TransitGatewayConfigurationDescribeEndpointStructure> =
  s.object<TransitGatewayConfigurationDescribeEndpointStructure>(
    {
      transitGatewayId: s.optional(s.string()),
      transitGatewayAttachmentId: s.optional(s.string()),
      availabilityZones: s.optional(s.array(s.string())),
      availabilityZoneIds: s.optional(s.array(s.string())),
      _keysMap: {
        transitGatewayId: "TransitGatewayId",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        availabilityZones: "AvailabilityZones",
        availabilityZoneIds: "AvailabilityZoneIds",
      },
    },
    { additionalProperties: s.json() },
  );
