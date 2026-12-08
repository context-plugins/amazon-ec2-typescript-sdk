import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modifyVerifiedAccessEndpointCidrOptionsSchema,
  type ModifyVerifiedAccessEndpointCidrOptions,
} from "./modify-verified-access-endpoint-cidr-options.js";
import {
  modifyVerifiedAccessEndpointEniOptionsSchema,
  type ModifyVerifiedAccessEndpointEniOptions,
} from "./modify-verified-access-endpoint-eni-options.js";
import {
  modifyVerifiedAccessEndpointLoadBalancerOptionsSchema,
  type ModifyVerifiedAccessEndpointLoadBalancerOptions,
} from "./modify-verified-access-endpoint-load-balancer-options.js";
import {
  modifyVerifiedAccessEndpointRdsOptionsSchema,
  type ModifyVerifiedAccessEndpointRdsOptions,
} from "./modify-verified-access-endpoint-rds-options.js";

export type ModifyVerifiedAccessEndpointRequest = {
  /** The ID of the Verified Access endpoint. */
  verifiedAccessEndpointId: string;
  /** The ID of the Verified Access group. */
  verifiedAccessGroupId?: string;
  loadBalancerOptions?: ModifyVerifiedAccessEndpointLoadBalancerOptions;
  networkInterfaceOptions?: ModifyVerifiedAccessEndpointEniOptions;
  /** A description for the Verified Access endpoint. */
  description?: string;
  /**
   * A unique, case-sensitive token that you provide to ensure idempotency of your modification
   * request. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  rdsOptions?: ModifyVerifiedAccessEndpointRdsOptions;
  cidrOptions?: ModifyVerifiedAccessEndpointCidrOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVerifiedAccessEndpointRequestSchema: Schema<ModifyVerifiedAccessEndpointRequest> =
  s.object<ModifyVerifiedAccessEndpointRequest>(
    {
      verifiedAccessEndpointId: s.string(),
      verifiedAccessGroupId: s.optional(s.string()),
      loadBalancerOptions: s.optional(s.lazy(() => modifyVerifiedAccessEndpointLoadBalancerOptionsSchema)),
      networkInterfaceOptions: s.optional(s.lazy(() => modifyVerifiedAccessEndpointEniOptionsSchema)),
      description: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      rdsOptions: s.optional(s.lazy(() => modifyVerifiedAccessEndpointRdsOptionsSchema)),
      cidrOptions: s.optional(s.lazy(() => modifyVerifiedAccessEndpointCidrOptionsSchema)),
      _keysMap: {
        verifiedAccessEndpointId: "VerifiedAccessEndpointId",
        verifiedAccessGroupId: "VerifiedAccessGroupId",
        loadBalancerOptions: "LoadBalancerOptions",
        networkInterfaceOptions: "NetworkInterfaceOptions",
        description: "Description",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        rdsOptions: "RdsOptions",
        cidrOptions: "CidrOptions",
      },
    },
    { additionalProperties: s.json() },
  );
