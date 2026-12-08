import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  payerResponsibilityVpcendpointaccountSchema,
  type PayerResponsibilityVpcendpointaccount,
} from "./payer-responsibility-vpcendpointaccount.js";
import { scopeVpcendpointchargesSchema, type ScopeVpcendpointcharges } from "./scope-vpcendpointcharges.js";

export type ActionModifyVpcEndpointPayerResponsibilityRequest = {
  /** @default "ModifyVpcEndpointPayerResponsibility" */
  action?: "ModifyVpcEndpointPayerResponsibility";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the VPC endpoint service. */
  serviceId?: string;
  /** The ID of the VPC endpoint. */
  vpcEndpointId: string;
  /** The Amazon Web Services account to which the usage of VPC endpoint is charged. */
  payerResponsibility: PayerResponsibilityVpcendpointaccount;
  /** The scope of usage/charges for which the billing account is being modified. */
  scope: ScopeVpcendpointcharges;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVpcEndpointPayerResponsibilityRequestSchema: Schema<ActionModifyVpcEndpointPayerResponsibilityRequest> =
  s.object<ActionModifyVpcEndpointPayerResponsibilityRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyVpcEndpointPayerResponsibility"),
        "ModifyVpcEndpointPayerResponsibility",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      serviceId: s.optional(s.string()),
      vpcEndpointId: s.string(),
      payerResponsibility: payerResponsibilityVpcendpointaccountSchema,
      scope: scopeVpcendpointchargesSchema,
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        serviceId: "ServiceId",
        vpcEndpointId: "VpcEndpointId",
        payerResponsibility: "PayerResponsibility",
        scope: "Scope",
      },
    },
    { additionalProperties: s.json() },
  );
