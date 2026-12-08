import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createVerifiedAccessEndpointCidrOptionsSchema,
  type CreateVerifiedAccessEndpointCidrOptions,
} from "./create-verified-access-endpoint-cidr-options.js";
import {
  createVerifiedAccessEndpointEniOptionsSchema,
  type CreateVerifiedAccessEndpointEniOptions,
} from "./create-verified-access-endpoint-eni-options.js";
import {
  createVerifiedAccessEndpointLoadBalancerOptionsSchema,
  type CreateVerifiedAccessEndpointLoadBalancerOptions,
} from "./create-verified-access-endpoint-load-balancer-options.js";
import {
  createVerifiedAccessEndpointRdsOptionsSchema,
  type CreateVerifiedAccessEndpointRdsOptions,
} from "./create-verified-access-endpoint-rds-options.js";
import { endpointTypeSchema, type EndpointType } from "./endpoint-type.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import {
  verifiedAccessSseSpecificationRequestSchema,
  type VerifiedAccessSseSpecificationRequest,
} from "./verified-access-sse-specification-request.js";

export type ActionCreateVerifiedAccessEndpointRequest = {
  /** @default "CreateVerifiedAccessEndpoint" */
  action?: "CreateVerifiedAccessEndpoint";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Verified Access group to associate the endpoint with. */
  verifiedAccessGroupId: string;
  /** The type of Verified Access endpoint to create. */
  endpointType: EndpointType;
  /** The type of attachment. @default "vpc" */
  attachmentType?: "vpc";
  /**
   * The ARN of the public TLS/SSL certificate in Amazon Web Services Certificate Manager to
   * associate with the endpoint. The CN in the certificate must match the DNS name your end users
   * will use to reach your application.
   */
  domainCertificateArn?: string;
  /** The DNS name for users to reach your application. */
  applicationDomain?: string;
  /** A custom identifier that is prepended to the DNS name that is generated for the endpoint. */
  endpointDomainPrefix?: string;
  /**
   * The IDs of the security groups to associate with the Verified Access endpoint. Required if
   * AttachmentType is set to vpc.
   */
  securityGroupIds?: string[];
  loadBalancerOptions?: CreateVerifiedAccessEndpointLoadBalancerOptions;
  networkInterfaceOptions?: CreateVerifiedAccessEndpointEniOptions;
  /** A description for the Verified Access endpoint. */
  description?: string;
  /** The Verified Access policy document. */
  policyDocument?: string;
  /** The tags to assign to the Verified Access endpoint. */
  tagSpecifications?: TagSpecification[];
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
  sseSpecification?: VerifiedAccessSseSpecificationRequest;
  rdsOptions?: CreateVerifiedAccessEndpointRdsOptions;
  cidrOptions?: CreateVerifiedAccessEndpointCidrOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateVerifiedAccessEndpointRequestSchema: Schema<ActionCreateVerifiedAccessEndpointRequest> =
  s.object<ActionCreateVerifiedAccessEndpointRequest>(
    {
      action: s.defaulted(s.literal("CreateVerifiedAccessEndpoint"), "CreateVerifiedAccessEndpoint"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      verifiedAccessGroupId: s.string(),
      endpointType: endpointTypeSchema,
      attachmentType: s.defaulted(s.literal("vpc"), "vpc"),
      domainCertificateArn: s.optional(s.string()),
      applicationDomain: s.optional(s.string()),
      endpointDomainPrefix: s.optional(s.string()),
      securityGroupIds: s.optional(s.array(s.string())),
      loadBalancerOptions: s.optional(s.lazy(() => createVerifiedAccessEndpointLoadBalancerOptionsSchema)),
      networkInterfaceOptions: s.optional(s.lazy(() => createVerifiedAccessEndpointEniOptionsSchema)),
      description: s.optional(s.string()),
      policyDocument: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      sseSpecification: s.optional(s.lazy(() => verifiedAccessSseSpecificationRequestSchema)),
      rdsOptions: s.optional(s.lazy(() => createVerifiedAccessEndpointRdsOptionsSchema)),
      cidrOptions: s.optional(s.lazy(() => createVerifiedAccessEndpointCidrOptionsSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        verifiedAccessGroupId: "VerifiedAccessGroupId",
        endpointType: "EndpointType",
        attachmentType: "AttachmentType",
        domainCertificateArn: "DomainCertificateArn",
        applicationDomain: "ApplicationDomain",
        endpointDomainPrefix: "EndpointDomainPrefix",
        securityGroupIds: "SecurityGroupIds",
        loadBalancerOptions: "LoadBalancerOptions",
        networkInterfaceOptions: "NetworkInterfaceOptions",
        description: "Description",
        policyDocument: "PolicyDocument",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        sseSpecification: "SseSpecification",
        rdsOptions: "RdsOptions",
        cidrOptions: "CidrOptions",
      },
    },
    { additionalProperties: s.json() },
  );
