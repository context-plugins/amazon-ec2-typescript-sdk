import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeAmazonElasticComputeCloudLaunchTemplateVersionApiSchema,
  type ResourceTypeAmazonElasticComputeCloudLaunchTemplateVersionApi,
} from "./resource-type-amazon-elastic-compute-cloud-launch-template-version-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type LaunchTemplateTagSpecificationRequest = {
  /**
   * The type of resource to tag. Valid Values lists all resource types for Amazon EC2 that can be
   * tagged. When you create a launch template, you can specify tags for the following resource
   * types only: instance | volume | network-interface | spot-instances-request. If the instance
   * does not include the resource type that you specify, the instance launch fails. For example,
   * not all instance types include a volume. To tag a resource after it has been created, see
   * CreateTags.
   */
  resourceType?: ResourceTypeAmazonElasticComputeCloudLaunchTemplateVersionApi;
  /** The tags to apply to the resource. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateTagSpecificationRequestSchema: Schema<LaunchTemplateTagSpecificationRequest> =
  s.object<LaunchTemplateTagSpecificationRequest>(
    {
      resourceType: s.optional(
        s.lazy(() => resourceTypeAmazonElasticComputeCloudLaunchTemplateVersionApiSchema),
      ),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        resourceType: "ResourceType",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
