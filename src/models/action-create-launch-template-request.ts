import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorRequestSchema, type OperatorRequest } from "./operator-request.js";
import {
  requestLaunchTemplateDataSchema,
  type RequestLaunchTemplateData,
} from "./request-launch-template-data.js";
import {
  tagSpecificationAmazonElasticComputeCloudFlowLogApiSchema,
  type TagSpecificationAmazonElasticComputeCloudFlowLogApi,
} from "./tag-specification-amazon-elastic-compute-cloud-flow-log-api.js";

export type ActionCreateLaunchTemplateRequest = {
  /** @default "CreateLaunchTemplate" */
  action?: "CreateLaunchTemplate";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request. If a
   * client token isn't specified, a randomly generated token is used in the request to ensure
   * idempotency. For more information, see Ensuring idempotency. Constraint: Maximum 128 ASCII
   * characters.
   */
  clientToken?: string;
  /** A name for the launch template. */
  launchTemplateName: string;
  /** A description for the first version of the launch template. */
  versionDescription?: string;
  launchTemplateData: RequestLaunchTemplateData;
  operator?: OperatorRequest;
  /**
   * The tags to apply to the launch template on creation. To tag the launch template, the resource
   * type must be launch-template. To specify the tags for the resources that are created when an
   * instance is launched, you must use the TagSpecifications parameter in the launch template data
   * structure.
   */
  tagSpecifications?: TagSpecificationAmazonElasticComputeCloudFlowLogApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateLaunchTemplateRequestSchema: Schema<ActionCreateLaunchTemplateRequest> =
  s.object<ActionCreateLaunchTemplateRequest>(
    {
      action: s.defaulted(s.literal("CreateLaunchTemplate"), "CreateLaunchTemplate"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      launchTemplateName: s.string(),
      versionDescription: s.optional(s.string()),
      launchTemplateData: requestLaunchTemplateDataSchema,
      operator: s.optional(s.lazy(() => operatorRequestSchema)),
      tagSpecifications: s.optional(
        s.array(s.lazy(() => tagSpecificationAmazonElasticComputeCloudFlowLogApiSchema)),
      ),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        clientToken: "ClientToken",
        launchTemplateName: "LaunchTemplateName",
        versionDescription: "VersionDescription",
        launchTemplateData: "LaunchTemplateData",
        operator: "Operator",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
