import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateIpamPolicyRequestSchema,
  type ActionCreateIpamPolicyRequest,
} from "../models/action-create-ipam-policy-request.js";
import {
  actionDeleteIpamPolicyRequestSchema,
  type ActionDeleteIpamPolicyRequest,
} from "../models/action-delete-ipam-policy-request.js";
import {
  actionDescribeIpamPoliciesRequestSchema,
  type ActionDescribeIpamPoliciesRequest,
} from "../models/action-describe-ipam-policies-request.js";
import {
  actionDisableIpamPolicyRequestSchema,
  type ActionDisableIpamPolicyRequest,
} from "../models/action-disable-ipam-policy-request.js";
import {
  actionEnableIpamPolicyRequestSchema,
  type ActionEnableIpamPolicyRequest,
} from "../models/action-enable-ipam-policy-request.js";
import type { Servers } from "../servers.js";

export class IpamPolicyApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Ipam Policy
   *
   * @remarks
   * Creates an IPAM policy. An IPAM policy is a set of rules that define how public IPv4 addresses
   * from IPAM pools are allocated to Amazon Web Services resources. Each rule maps an Amazon Web
   * Services service to IPAM pools that the service will use to get IP addresses. A single policy
   * can have multiple rules and be applied to multiple Amazon Web Services Regions. If the IPAM
   * pool run out of addresses then the services fallback to Amazon-provided IP addresses. A policy
   * can be applied to an individual Amazon Web Services account or an entity within Amazon Web
   * Services Organizations. For more information, see Define public IPv4 allocation strategy with
   * IPAM policies in the Amazon VPC IPAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIpamPolicy(
    request: IpamPolicyApi.CreateIpamPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateIpamPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateIpamPolicyRequestSchema }],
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
   * Delete Ipam Policy
   *
   * @remarks
   * Deletes an IPAM policy. An IPAM policy is a set of rules that define how public IPv4 addresses
   * from IPAM pools are allocated to Amazon Web Services resources. Each rule maps an Amazon Web
   * Services service to IPAM pools that the service will use to get IP addresses. A single policy
   * can have multiple rules and be applied to multiple Amazon Web Services Regions. If the IPAM
   * pool run out of addresses then the services fallback to Amazon-provided IP addresses. A policy
   * can be applied to an individual Amazon Web Services account or an entity within Amazon Web
   * Services Organizations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIpamPolicy(
    request: IpamPolicyApi.DeleteIpamPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteIpamPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteIpamPolicyRequestSchema }],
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
   * Describe Ipam Policies
   *
   * @remarks
   * Describes one or more IPAM policies. An IPAM policy is a set of rules that define how public
   * IPv4 addresses from IPAM pools are allocated to Amazon Web Services resources. Each rule maps
   * an Amazon Web Services service to IPAM pools that the service will use to get IP addresses. A
   * single policy can have multiple rules and be applied to multiple Amazon Web Services Regions.
   * If the IPAM pool run out of addresses then the services fallback to Amazon-provided IP
   * addresses. A policy can be applied to an individual Amazon Web Services account or an entity
   * within Amazon Web Services Organizations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIpamPolicies(
    request: IpamPolicyApi.DescribeIpamPoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeIpamPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeIpamPoliciesRequestSchema }],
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
   * Disable Ipam Policy
   *
   * @remarks
   * Disables an IPAM policy. An IPAM policy is a set of rules that define how public IPv4 addresses
   * from IPAM pools are allocated to Amazon Web Services resources. Each rule maps an Amazon Web
   * Services service to IPAM pools that the service will use to get IP addresses. A single policy
   * can have multiple rules and be applied to multiple Amazon Web Services Regions. If the IPAM
   * pool run out of addresses then the services fallback to Amazon-provided IP addresses. A policy
   * can be applied to an individual Amazon Web Services account or an entity within Amazon Web
   * Services Organizations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableIpamPolicy(
    request: IpamPolicyApi.DisableIpamPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableIpamPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDisableIpamPolicyRequestSchema }],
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
   * Enable Ipam Policy
   *
   * @remarks
   * Enables an IPAM policy. An IPAM policy is a set of rules that define how public IPv4 addresses
   * from IPAM pools are allocated to Amazon Web Services resources. Each rule maps an Amazon Web
   * Services service to IPAM pools that the service will use to get IP addresses. A single policy
   * can have multiple rules and be applied to multiple Amazon Web Services Regions. If the IPAM
   * pool run out of addresses then the services fallback to Amazon-provided IP addresses. A policy
   * can be applied to an individual Amazon Web Services account or an entity within Amazon Web
   * Services Organizations. For more information, see Define public IPv4 allocation strategy with
   * IPAM policies in the Amazon VPC IPAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableIpamPolicy(
    request: IpamPolicyApi.EnableIpamPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableIpamPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionEnableIpamPolicyRequestSchema }],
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

export namespace IpamPolicyApi {
  export type CreateIpamPolicyRequestParams = {
    body2: ActionCreateIpamPolicyRequest;
  };

  export type DeleteIpamPolicyRequestParams = {
    body2: ActionDeleteIpamPolicyRequest;
  };

  export type DescribeIpamPoliciesRequestParams = {
    body2: ActionDescribeIpamPoliciesRequest;
  };

  export type DisableIpamPolicyRequestParams = {
    body2: ActionDisableIpamPolicyRequest;
  };

  export type EnableIpamPolicyRequestParams = {
    body2: ActionEnableIpamPolicyRequest;
  };
}
