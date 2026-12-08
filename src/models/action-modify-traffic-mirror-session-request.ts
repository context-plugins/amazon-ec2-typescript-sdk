import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  removeFieldAmazonElasticComputeCloudTrafficMirrorSessionApiSchema,
  type RemoveFieldAmazonElasticComputeCloudTrafficMirrorSessionApi,
} from "./remove-field-amazon-elastic-compute-cloud-traffic-mirror-session-api.js";

export type ActionModifyTrafficMirrorSessionRequest = {
  /** @default "ModifyTrafficMirrorSession" */
  action?: "ModifyTrafficMirrorSession";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Traffic Mirror session. */
  trafficMirrorSessionId: string;
  /**
   * The Traffic Mirror target. The target must be in the same VPC as the source, or have a VPC
   * peering connection with the source.
   */
  trafficMirrorTargetId?: string;
  /** The ID of the Traffic Mirror filter. */
  trafficMirrorFilterId?: string;
  /**
   * The number of bytes in each packet to mirror. These are bytes after the VXLAN header. To mirror
   * a subset, set this to the length (in bytes) to mirror. For example, if you set this value to
   * 100, then the first 100 bytes that meet the filter criteria are copied to the target. Do not
   * specify this parameter when you want to mirror the entire packet. For sessions with Network
   * Load Balancer (NLB) traffic mirror targets, the default PacketLength will be set to 8500. Valid
   * values are 1-8500. Setting a PacketLength greater than 8500 will result in an error response.
   */
  packetLength?: number;
  /**
   * The session number determines the order in which sessions are evaluated when an interface is
   * used by multiple sessions. The first session with a matching filter is the one that mirrors the
   * packets. Valid values are 1-32766.
   */
  sessionNumber?: number;
  /** The virtual network ID of the Traffic Mirror session. */
  virtualNetworkId?: number;
  /** The description to assign to the Traffic Mirror session. */
  description?: string;
  /**
   * The properties that you want to remove from the Traffic Mirror session. When you remove a
   * property from a Traffic Mirror session, the property is set to the default.
   */
  removeFields?: RemoveFieldAmazonElasticComputeCloudTrafficMirrorSessionApi[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyTrafficMirrorSessionRequestSchema: Schema<ActionModifyTrafficMirrorSessionRequest> =
  s.object<ActionModifyTrafficMirrorSessionRequest>(
    {
      action: s.defaulted(s.literal("ModifyTrafficMirrorSession"), "ModifyTrafficMirrorSession"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      trafficMirrorSessionId: s.string(),
      trafficMirrorTargetId: s.optional(s.string()),
      trafficMirrorFilterId: s.optional(s.string()),
      packetLength: s.optional(s.int()),
      sessionNumber: s.optional(s.int()),
      virtualNetworkId: s.optional(s.int()),
      description: s.optional(s.string()),
      removeFields: s.optional(
        s.array(s.lazy(() => removeFieldAmazonElasticComputeCloudTrafficMirrorSessionApiSchema)),
      ),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        trafficMirrorSessionId: "TrafficMirrorSessionId",
        trafficMirrorTargetId: "TrafficMirrorTargetId",
        trafficMirrorFilterId: "TrafficMirrorFilterId",
        packetLength: "PacketLength",
        sessionNumber: "SessionNumber",
        virtualNetworkId: "VirtualNetworkId",
        description: "Description",
        removeFields: "RemoveFields",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
