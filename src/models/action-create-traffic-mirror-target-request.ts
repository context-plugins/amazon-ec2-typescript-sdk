import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateTrafficMirrorTargetRequest = {
  /** @default "CreateTrafficMirrorTarget" */
  action?: "CreateTrafficMirrorTarget";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The network interface ID that is associated with the target. */
  networkInterfaceId?: string;
  /**
   * The Amazon Resource Name (ARN) of the Network Load Balancer that is associated with the target.
   */
  networkLoadBalancerArn?: string;
  /** The description of the Traffic Mirror target. */
  description?: string;
  /** The tags to assign to the Traffic Mirror target. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see How to ensure idempotency.
   */
  clientToken?: string;
  /** The ID of the Gateway Load Balancer endpoint. */
  gatewayLoadBalancerEndpointId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateTrafficMirrorTargetRequestSchema: Schema<ActionCreateTrafficMirrorTargetRequest> =
  s.object<ActionCreateTrafficMirrorTargetRequest>(
    {
      action: s.defaulted(s.literal("CreateTrafficMirrorTarget"), "CreateTrafficMirrorTarget"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      networkInterfaceId: s.optional(s.string()),
      networkLoadBalancerArn: s.optional(s.string()),
      description: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      gatewayLoadBalancerEndpointId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        networkInterfaceId: "NetworkInterfaceId",
        networkLoadBalancerArn: "NetworkLoadBalancerArn",
        description: "Description",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
        clientToken: "ClientToken",
        gatewayLoadBalancerEndpointId: "GatewayLoadBalancerEndpointId",
      },
    },
    { additionalProperties: s.json() },
  );
