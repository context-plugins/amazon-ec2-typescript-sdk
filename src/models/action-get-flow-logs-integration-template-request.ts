import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { integrateServicesSchema, type IntegrateServices } from "./integrate-services.js";

export type ActionGetFlowLogsIntegrationTemplateRequest = {
  /** @default "GetFlowLogsIntegrationTemplate" */
  action?: "GetFlowLogsIntegrationTemplate";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the flow log. */
  flowLogId: string;
  /** To store the CloudFormation template in Amazon S3, specify the location in Amazon S3. */
  configDeliveryS3DestinationArn: string;
  integrateServices: IntegrateServices;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetFlowLogsIntegrationTemplateRequestSchema: Schema<ActionGetFlowLogsIntegrationTemplateRequest> =
  s.object<ActionGetFlowLogsIntegrationTemplateRequest>(
    {
      action: s.defaulted(s.literal("GetFlowLogsIntegrationTemplate"), "GetFlowLogsIntegrationTemplate"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      flowLogId: s.string(),
      configDeliveryS3DestinationArn: s.string(),
      integrateServices: integrateServicesSchema,
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        flowLogId: "FlowLogId",
        configDeliveryS3DestinationArn: "ConfigDeliveryS3DestinationArn",
        integrateServices: "IntegrateServices",
      },
    },
    { additionalProperties: s.json() },
  );
