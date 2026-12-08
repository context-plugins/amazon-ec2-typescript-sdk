import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentTypeSchema, type AttachmentType } from "./attachment-type.js";
import {
  endpointTypeVerifiedAccessEndpointSchema,
  type EndpointTypeVerifiedAccessEndpoint,
} from "./endpoint-type-verified-access-endpoint.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  verifiedAccessEndpointCidrOptionsSchema,
  type VerifiedAccessEndpointCidrOptions,
} from "./verified-access-endpoint-cidr-options.js";
import {
  verifiedAccessEndpointEniOptionsSchema,
  type VerifiedAccessEndpointEniOptions,
} from "./verified-access-endpoint-eni-options.js";
import {
  verifiedAccessEndpointLoadBalancerOptionsSchema,
  type VerifiedAccessEndpointLoadBalancerOptions,
} from "./verified-access-endpoint-load-balancer-options.js";
import {
  verifiedAccessEndpointRdsOptionsSchema,
  type VerifiedAccessEndpointRdsOptions,
} from "./verified-access-endpoint-rds-options.js";
import {
  verifiedAccessEndpointStatusSchema,
  type VerifiedAccessEndpointStatus,
} from "./verified-access-endpoint-status.js";
import {
  verifiedAccessSseSpecificationResponseSchema,
  type VerifiedAccessSseSpecificationResponse,
} from "./verified-access-sse-specification-response.js";

export type VerifiedAccessEndpoint = {
  /** The ID of the Amazon Web Services Verified Access instance. */
  verifiedAccessInstanceId?: string;
  /** The ID of the Amazon Web Services Verified Access group. */
  verifiedAccessGroupId?: string;
  /** The ID of the Amazon Web Services Verified Access endpoint. */
  verifiedAccessEndpointId?: string;
  /** The DNS name for users to reach your application. */
  applicationDomain?: string;
  /**
   * The type of Amazon Web Services Verified Access endpoint. Incoming application requests will be
   * sent to an IP address, load balancer or a network interface depending on the endpoint type
   * specified.
   */
  endpointType?: EndpointTypeVerifiedAccessEndpoint;
  /**
   * The type of attachment used to provide connectivity between the Amazon Web Services Verified
   * Access endpoint and the application.
   */
  attachmentType?: AttachmentType;
  /** The ARN of a public TLS/SSL certificate imported into or created with ACM. */
  domainCertificateArn?: string;
  /** A DNS name that is generated for the endpoint. */
  endpointDomain?: string;
  /** Returned if endpoint has a device trust provider attached. */
  deviceValidationDomain?: string;
  /** The IDs of the security groups for the endpoint. */
  securityGroupIds?: string[];
  loadBalancerOptions?: VerifiedAccessEndpointLoadBalancerOptions;
  networkInterfaceOptions?: VerifiedAccessEndpointEniOptions;
  status?: VerifiedAccessEndpointStatus;
  /** A description for the Amazon Web Services Verified Access endpoint. */
  description?: string;
  /** The creation time. */
  creationTime?: string;
  /** The last updated time. */
  lastUpdatedTime?: string;
  /** The deletion time. */
  deletionTime?: string;
  /** The tags. */
  tags?: Tag[];
  sseSpecification?: VerifiedAccessSseSpecificationResponse;
  rdsOptions?: VerifiedAccessEndpointRdsOptions;
  cidrOptions?: VerifiedAccessEndpointCidrOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessEndpointSchema: Schema<VerifiedAccessEndpoint> = s.object<VerifiedAccessEndpoint>(
  {
    verifiedAccessInstanceId: s.optional(s.string()),
    verifiedAccessGroupId: s.optional(s.string()),
    verifiedAccessEndpointId: s.optional(s.string()),
    applicationDomain: s.optional(s.string()),
    endpointType: s.optional(s.lazy(() => endpointTypeVerifiedAccessEndpointSchema)),
    attachmentType: s.optional(s.lazy(() => attachmentTypeSchema)),
    domainCertificateArn: s.optional(s.string()),
    endpointDomain: s.optional(s.string()),
    deviceValidationDomain: s.optional(s.string()),
    securityGroupIds: s.optional(s.array(s.string())),
    loadBalancerOptions: s.optional(s.lazy(() => verifiedAccessEndpointLoadBalancerOptionsSchema)),
    networkInterfaceOptions: s.optional(s.lazy(() => verifiedAccessEndpointEniOptionsSchema)),
    status: s.optional(s.lazy(() => verifiedAccessEndpointStatusSchema)),
    description: s.optional(s.string()),
    creationTime: s.optional(s.string()),
    lastUpdatedTime: s.optional(s.string()),
    deletionTime: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    sseSpecification: s.optional(s.lazy(() => verifiedAccessSseSpecificationResponseSchema)),
    rdsOptions: s.optional(s.lazy(() => verifiedAccessEndpointRdsOptionsSchema)),
    cidrOptions: s.optional(s.lazy(() => verifiedAccessEndpointCidrOptionsSchema)),
    _keysMap: {
      verifiedAccessInstanceId: "VerifiedAccessInstanceId",
      verifiedAccessGroupId: "VerifiedAccessGroupId",
      verifiedAccessEndpointId: "VerifiedAccessEndpointId",
      applicationDomain: "ApplicationDomain",
      endpointType: "EndpointType",
      attachmentType: "AttachmentType",
      domainCertificateArn: "DomainCertificateArn",
      endpointDomain: "EndpointDomain",
      deviceValidationDomain: "DeviceValidationDomain",
      securityGroupIds: "SecurityGroupIds",
      loadBalancerOptions: "LoadBalancerOptions",
      networkInterfaceOptions: "NetworkInterfaceOptions",
      status: "Status",
      description: "Description",
      creationTime: "CreationTime",
      lastUpdatedTime: "LastUpdatedTime",
      deletionTime: "DeletionTime",
      tags: "Tags",
      sseSpecification: "SseSpecification",
      rdsOptions: "RdsOptions",
      cidrOptions: "CidrOptions",
    },
  },
  { additionalProperties: s.json() },
);
