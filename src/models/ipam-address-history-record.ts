import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceComplianceStatusSchema,
  type ResourceComplianceStatus,
} from "./resource-compliance-status.js";
import { resourceOverlapStatusSchema, type ResourceOverlapStatus } from "./resource-overlap-status.js";
import {
  resourceTypeIpamAddressHistoryRecordSchema,
  type ResourceTypeIpamAddressHistoryRecord,
} from "./resource-type-ipam-address-history-record.js";

export type IpamAddressHistoryRecord = {
  /** The ID of the resource owner. */
  resourceOwnerId?: string;
  /** The Amazon Web Services Region of the resource. */
  resourceRegion?: string;
  /** The type of the resource. */
  resourceType?: ResourceTypeIpamAddressHistoryRecord;
  /** The ID of the resource. */
  resourceId?: string;
  /** The CIDR of the resource. */
  resourceCidr?: string;
  /** The name of the resource. */
  resourceName?: string;
  /**
   * The compliance status of a resource. For more information on compliance statuses, see Monitor
   * CIDR usage by resource in the Amazon VPC IPAM User Guide.
   */
  resourceComplianceStatus?: ResourceComplianceStatus;
  /**
   * The overlap status of an IPAM resource. The overlap status tells you if the CIDR for a resource
   * overlaps with another CIDR in the scope. For more information on overlap statuses, see Monitor
   * CIDR usage by resource in the Amazon VPC IPAM User Guide.
   */
  resourceOverlapStatus?: ResourceOverlapStatus;
  /** The VPC ID of the resource. */
  vpcId?: string;
  /**
   * Sampled start time of the resource-to-CIDR association within the IPAM scope. Changes are
   * picked up in periodic snapshots, so the start time may have occurred before this specific time.
   */
  sampledStartTime?: Date;
  /**
   * Sampled end time of the resource-to-CIDR association within the IPAM scope. Changes are picked
   * up in periodic snapshots, so the end time may have occurred before this specific time.
   */
  sampledEndTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamAddressHistoryRecordSchema: Schema<IpamAddressHistoryRecord> =
  s.object<IpamAddressHistoryRecord>(
    {
      resourceOwnerId: s.optional(s.string()),
      resourceRegion: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeIpamAddressHistoryRecordSchema)),
      resourceId: s.optional(s.string()),
      resourceCidr: s.optional(s.string()),
      resourceName: s.optional(s.string()),
      resourceComplianceStatus: s.optional(s.lazy(() => resourceComplianceStatusSchema)),
      resourceOverlapStatus: s.optional(s.lazy(() => resourceOverlapStatusSchema)),
      vpcId: s.optional(s.string()),
      sampledStartTime: s.optional(s.dateTime()),
      sampledEndTime: s.optional(s.dateTime()),
      _keysMap: {
        resourceOwnerId: "ResourceOwnerId",
        resourceRegion: "ResourceRegion",
        resourceType: "ResourceType",
        resourceId: "ResourceId",
        resourceCidr: "ResourceCidr",
        resourceName: "ResourceName",
        resourceComplianceStatus: "ResourceComplianceStatus",
        resourceOverlapStatus: "ResourceOverlapStatus",
        vpcId: "VpcId",
        sampledStartTime: "SampledStartTime",
        sampledEndTime: "SampledEndTime",
      },
    },
    { additionalProperties: s.json() },
  );
