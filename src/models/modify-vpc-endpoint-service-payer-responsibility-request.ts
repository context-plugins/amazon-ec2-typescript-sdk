import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyVpcEndpointServicePayerResponsibilityRequest = {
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

export const modifyVpcEndpointServicePayerResponsibilityRequestSchema: Schema<ModifyVpcEndpointServicePayerResponsibilityRequest> =
  s.object<ModifyVpcEndpointServicePayerResponsibilityRequest>(
    {
      dryRun: s.optional(s.boolean()),
      serviceId: s.string(),
      payerResponsibility: s.defaulted(s.literal("ServiceOwner"), "ServiceOwner"),
      _keysMap: {
        dryRun: "DryRun",
        serviceId: "ServiceId",
        payerResponsibility: "PayerResponsibility",
      },
    },
    { additionalProperties: s.json() },
  );
