import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateIpamPrefixListResolverTargetRequestSchema,
  type ActionCreateIpamPrefixListResolverTargetRequest,
} from "../models/action-create-ipam-prefix-list-resolver-target-request.js";
import {
  actionDeleteIpamPrefixListResolverTargetRequestSchema,
  type ActionDeleteIpamPrefixListResolverTargetRequest,
} from "../models/action-delete-ipam-prefix-list-resolver-target-request.js";
import {
  actionDescribeIpamPrefixListResolverTargetsRequestSchema,
  type ActionDescribeIpamPrefixListResolverTargetsRequest,
} from "../models/action-describe-ipam-prefix-list-resolver-targets-request.js";
import {
  actionModifyIpamPrefixListResolverTargetRequestSchema,
  type ActionModifyIpamPrefixListResolverTargetRequest,
} from "../models/action-modify-ipam-prefix-list-resolver-target-request.js";
import type { Servers } from "../servers.js";

export class IpamPrefixListResolverTargetApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Ipam Prefix List Resolver Target
   *
   * @remarks
   * Creates an IPAM prefix list resolver target. An IPAM prefix list resolver target is an
   * association between a specific customer-managed prefix list and an IPAM prefix list resolver.
   * The target enables the resolver to synchronize CIDRs selected by its rules into the specified
   * prefix list, which can then be referenced in Amazon Web Services resources. For more
   * information about IPAM prefix list resolver, see Automate prefix list updates with IPAM in the
   * Amazon VPC IPAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIpamPrefixListResolverTarget(
    request: IpamPrefixListResolverTargetApi.CreateIpamPrefixListResolverTargetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateIpamPrefixListResolverTarget"),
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
              schema: actionCreateIpamPrefixListResolverTargetRequestSchema,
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
   * Delete Ipam Prefix List Resolver Target
   *
   * @remarks
   * Deletes an IPAM prefix list resolver target. This removes the association between the resolver
   * and the managed prefix list, stopping automatic CIDR synchronization. For more information
   * about IPAM prefix list resolver, see Automate prefix list updates with IPAM in the Amazon VPC
   * IPAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIpamPrefixListResolverTarget(
    request: IpamPrefixListResolverTargetApi.DeleteIpamPrefixListResolverTargetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteIpamPrefixListResolverTarget"),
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
              schema: actionDeleteIpamPrefixListResolverTargetRequestSchema,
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
   * Describe Ipam Prefix List Resolver Targets
   *
   * @remarks
   * Describes one or more IPAM prefix list resolver Targets. Use this operation to view the
   * configuration and status of resolver targets.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIpamPrefixListResolverTargets(
    request: IpamPrefixListResolverTargetApi.DescribeIpamPrefixListResolverTargetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeIpamPrefixListResolverTargets"),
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
              schema: actionDescribeIpamPrefixListResolverTargetsRequestSchema,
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
   * Modify Ipam Prefix List Resolver Target
   *
   * @remarks
   * Modifies an IPAM prefix list resolver target. You can update version tracking settings and the
   * desired version of the target prefix list.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyIpamPrefixListResolverTarget(
    request: IpamPrefixListResolverTargetApi.ModifyIpamPrefixListResolverTargetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyIpamPrefixListResolverTarget"),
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
              schema: actionModifyIpamPrefixListResolverTargetRequestSchema,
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
}

export namespace IpamPrefixListResolverTargetApi {
  export type CreateIpamPrefixListResolverTargetRequestParams = {
    body2: ActionCreateIpamPrefixListResolverTargetRequest;
  };

  export type DeleteIpamPrefixListResolverTargetRequestParams = {
    body2: ActionDeleteIpamPrefixListResolverTargetRequest;
  };

  export type DescribeIpamPrefixListResolverTargetsRequestParams = {
    body2: ActionDescribeIpamPrefixListResolverTargetsRequest;
  };

  export type ModifyIpamPrefixListResolverTargetRequestParams = {
    body2: ActionModifyIpamPrefixListResolverTargetRequest;
  };
}
