import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionApplySecurityGroupsToClientVpnTargetNetworkRequestSchema,
  type ActionApplySecurityGroupsToClientVpnTargetNetworkRequest,
} from "../models/action-apply-security-groups-to-client-vpn-target-network-request.js";
import {
  actionAuthorizeSecurityGroupIngressRequestSchema,
  type ActionAuthorizeSecurityGroupIngressRequest,
} from "../models/action-authorize-security-group-ingress-request.js";
import {
  actionCreateSecurityGroupRequestSchema,
  type ActionCreateSecurityGroupRequest,
} from "../models/action-create-security-group-request.js";
import {
  actionDeleteSecurityGroupRequestSchema,
  type ActionDeleteSecurityGroupRequest,
} from "../models/action-delete-security-group-request.js";
import {
  actionDescribeSecurityGroupsRequestSchema,
  type ActionDescribeSecurityGroupsRequest,
} from "../models/action-describe-security-groups-request.js";
import {
  actionGetSecurityGroupsForVpcRequestSchema,
  type ActionGetSecurityGroupsForVpcRequest,
} from "../models/action-get-security-groups-for-vpc-request.js";
import type { Servers } from "../servers.js";

export class SecurityGroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Apply Security Groups To Client Vpn Target Network
   *
   * @remarks
   * Applies a security group to the association between the target network and the Client VPN
   * endpoint. This action replaces the existing security groups with the specified security groups.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  applySecurityGroupsToClientVpnTargetNetwork(
    request: SecurityGroups.ApplySecurityGroupsToClientVpnTargetNetworkRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ApplySecurityGroupsToClientVpnTargetNetwork"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionApplySecurityGroupsToClientVpnTargetNetworkRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Authorize Security Group Ingress
   *
   * @remarks
   * Adds the specified inbound (ingress) rules to a security group. An inbound rule permits
   * instances to receive traffic from the specified IPv4 or IPv6 address range, the IP address
   * ranges that are specified by a prefix list, or the instances that are associated with a
   * destination security group. For more information, see Security group rules. You must specify
   * exactly one of the following sources: an IPv4 or IPv6 address range, a prefix list, or a
   * security group. You must specify a protocol for each rule (for example, TCP). If the protocol
   * is TCP or UDP, you must also specify a port or port range. If the protocol is ICMP or ICMPv6,
   * you must also specify the ICMP/ICMPv6 type and code. Rule changes are propagated to instances
   * associated with the security group as quickly as possible. However, a small delay might occur.
   * For examples of rules that you can add to security groups for specific access scenarios, see
   * Security group rules for different use cases in the Amazon EC2 User Guide. For more information
   * about security group quotas, see Amazon VPC quotas in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  authorizeSecurityGroupIngress2(
    request: SecurityGroups.AuthorizeSecurityGroupIngress2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AuthorizeSecurityGroupIngress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAuthorizeSecurityGroupIngressRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Security Group
   *
   * @remarks
   * Creates a security group. A security group acts as a virtual firewall for your instance to
   * control inbound and outbound traffic. For more information, see Amazon EC2 security groups in
   * the Amazon EC2 User Guide and Security groups for your VPC in the Amazon VPC User Guide. When
   * you create a security group, you specify a friendly name of your choice. You can't have two
   * security groups for the same VPC with the same name. You have a default security group for use
   * in your VPC. If you don't specify a security group when you launch an instance, the instance is
   * launched into the appropriate default security group. A default security group includes a
   * default rule that grants instances unrestricted network access to each other. You can add or
   * remove rules from your security groups using AuthorizeSecurityGroupIngress,
   * AuthorizeSecurityGroupEgress, RevokeSecurityGroupIngress, and RevokeSecurityGroupEgress. For
   * more information about VPC security group limits, see Amazon VPC Limits.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSecurityGroup(
    request: SecurityGroups.CreateSecurityGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateSecurityGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateSecurityGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete Security Group
   *
   * @remarks
   * Deletes a security group. If you attempt to delete a security group that is associated with an
   * instance or network interface, is referenced by another security group in the same VPC, or has
   * a VPC association, the operation fails with DependencyViolation.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSecurityGroup(
    request: SecurityGroups.DeleteSecurityGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteSecurityGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteSecurityGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Security Groups
   *
   * @remarks
   * Describes the specified security groups or all of your security groups.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSecurityGroups(
    request: SecurityGroups.DescribeSecurityGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSecurityGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeSecurityGroupsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Security Groups For Vpc
   *
   * @remarks
   * Gets security groups that can be associated by the Amazon Web Services account making the
   * request with network interfaces in the specified VPC.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSecurityGroupsForVpc(
    request: SecurityGroups.GetSecurityGroupsForVpcRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetSecurityGroupsForVpc"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetSecurityGroupsForVpcRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace SecurityGroups {
  export type ApplySecurityGroupsToClientVpnTargetNetworkRequestParams = {
    body2: ActionApplySecurityGroupsToClientVpnTargetNetworkRequest;
  };

  export type AuthorizeSecurityGroupIngress2Request = {
    body2: ActionAuthorizeSecurityGroupIngressRequest;
  };

  export type CreateSecurityGroupRequestParams = {
    body2: ActionCreateSecurityGroupRequest;
  };

  export type DeleteSecurityGroupRequestParams = {
    body2: ActionDeleteSecurityGroupRequest;
  };

  export type DescribeSecurityGroupsRequestParams = {
    body2: ActionDescribeSecurityGroupsRequest;
  };

  export type GetSecurityGroupsForVpcRequestParams = {
    body2: ActionGetSecurityGroupsForVpcRequest;
  };
}
