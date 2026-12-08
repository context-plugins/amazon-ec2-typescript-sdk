import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentStateSchema, type AttachmentState } from "./attachment-state.js";
import { modificationStateSchema, type ModificationState } from "./modification-state.js";
import {
  typeAmazonElasticComputeCloudNatGatewayApiSchema,
  type TypeAmazonElasticComputeCloudNatGatewayApi,
} from "./type-amazon-elastic-compute-cloud-nat-gateway-api.js";

export type NatGatewayAttachedAppliance = {
  /**
   * The type of appliance attached to the NAT Gateway. For network firewall proxy functionality,
   * this will be "network-firewall-proxy".
   */
  type?: TypeAmazonElasticComputeCloudNatGatewayApi;
  /**
   * The Amazon Resource Name (ARN) of the attached appliance, identifying the specific proxy or
   * security appliance resource.
   */
  applianceArn?: string;
  /**
   * The VPC endpoint ID used to route traffic from application VPCs to the proxy for inspection and
   * filtering.
   */
  vpcEndpointId?: string;
  /** The current attachment state of the appliance. */
  attachmentState?: AttachmentState;
  /** The current modification state of the appliance. */
  modificationState?: ModificationState;
  /** The failure code if the appliance attachment or modification operation failed. */
  failureCode?: string;
  /**
   * A descriptive message explaining the failure if the appliance attachment or modification
   * operation failed.
   */
  failureMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const natGatewayAttachedApplianceSchema: Schema<NatGatewayAttachedAppliance> =
  s.object<NatGatewayAttachedAppliance>(
    {
      type: s.optional(s.lazy(() => typeAmazonElasticComputeCloudNatGatewayApiSchema)),
      applianceArn: s.optional(s.string()),
      vpcEndpointId: s.optional(s.string()),
      attachmentState: s.optional(s.lazy(() => attachmentStateSchema)),
      modificationState: s.optional(s.lazy(() => modificationStateSchema)),
      failureCode: s.optional(s.string()),
      failureMessage: s.optional(s.string()),
      _keysMap: {
        type: "Type",
        applianceArn: "ApplianceArn",
        vpcEndpointId: "VpcEndpointId",
        attachmentState: "AttachmentState",
        modificationState: "ModificationState",
        failureCode: "FailureCode",
        failureMessage: "FailureMessage",
      },
    },
    { additionalProperties: s.json() },
  );
