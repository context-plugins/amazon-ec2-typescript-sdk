import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyVpcEndpointServicePayerResponsibilityRequest = {
  /** @default "ModifyVpcEndpointServicePayerResponsibility" */
  action?: "ModifyVpcEndpointServicePayerResponsibility";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the service. */
  serviceId: string;
  /**
   * The entity that is responsible for the endpoint costs. The default is the endpoint owner. If
   * you set the payer responsibility to the service owner, you cannot set it back to the endpoint
   * owner.
   *
   * @default "ServiceOwner"
   */
  payerResponsibility?: "ServiceOwner";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVpcEndpointServicePayerResponsibilityRequestSchema: Schema<ActionModifyVpcEndpointServicePayerResponsibilityRequest> =
  s.object<ActionModifyVpcEndpointServicePayerResponsibilityRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyVpcEndpointServicePayerResponsibility"),
        "ModifyVpcEndpointServicePayerResponsibility",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      serviceId: s.string(),
      payerResponsibility: s.defaulted(s.literal("ServiceOwner"), "ServiceOwner"),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        serviceId: "ServiceId",
        payerResponsibility: "PayerResponsibility",
      },
    },
    { additionalProperties: s.json() },
  );
