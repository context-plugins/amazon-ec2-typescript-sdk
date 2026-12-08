import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateIpamPrefixListResolverRequestSchema,
  type ActionCreateIpamPrefixListResolverRequest,
} from "../models/action-create-ipam-prefix-list-resolver-request.js";
import {
  actionDeleteIpamPrefixListResolverRequestSchema,
  type ActionDeleteIpamPrefixListResolverRequest,
} from "../models/action-delete-ipam-prefix-list-resolver-request.js";
import {
  actionDescribeIpamPrefixListResolversRequestSchema,
  type ActionDescribeIpamPrefixListResolversRequest,
} from "../models/action-describe-ipam-prefix-list-resolvers-request.js";
import {
  actionModifyIpamPrefixListResolverRequestSchema,
  type ActionModifyIpamPrefixListResolverRequest,
} from "../models/action-modify-ipam-prefix-list-resolver-request.js";
import type { Servers } from "../servers.js";

export class IpamPrefixListResolverApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Ipam Prefix List Resolver
   *
   * @remarks
   * Creates an IPAM prefix list resolver. An IPAM prefix list resolver is a component that manages
   * the synchronization between IPAM's CIDR selection rules and customer-managed prefix lists. It
   * automates connectivity configurations by selecting CIDRs from IPAM's database based on your
   * business logic and synchronizing them with prefix lists used in resources such as VPC route
   * tables and security groups. For more information about IPAM prefix list resolver, see Automate
   * prefix list updates with IPAM in the Amazon VPC IPAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIpamPrefixListResolver(
    request: IpamPrefixListResolverApi.CreateIpamPrefixListResolverRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateIpamPrefixListResolver"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateIpamPrefixListResolverRequestSchema },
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
   * Delete Ipam Prefix List Resolver
   *
   * @remarks
   * Deletes an IPAM prefix list resolver. Before deleting a resolver, you must first delete all
   * resolver targets associated with it.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIpamPrefixListResolver(
    request: IpamPrefixListResolverApi.DeleteIpamPrefixListResolverRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteIpamPrefixListResolver"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteIpamPrefixListResolverRequestSchema },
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
   * Describe Ipam Prefix List Resolvers
   *
   * @remarks
   * Describes one or more IPAM prefix list resolvers. Use this operation to view the configuration,
   * status, and properties of your resolvers.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIpamPrefixListResolvers(
    request: IpamPrefixListResolverApi.DescribeIpamPrefixListResolversRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeIpamPrefixListResolvers"),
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
              schema: actionDescribeIpamPrefixListResolversRequestSchema,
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
   * Modify Ipam Prefix List Resolver
   *
   * @remarks
   * Modifies an IPAM prefix list resolver. You can update the description and CIDR selection rules.
   * Changes to rules will trigger re-evaluation and potential updates to associated prefix lists.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyIpamPrefixListResolver(
    request: IpamPrefixListResolverApi.ModifyIpamPrefixListResolverRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyIpamPrefixListResolver"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyIpamPrefixListResolverRequestSchema },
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

export namespace IpamPrefixListResolverApi {
  export type CreateIpamPrefixListResolverRequestParams = {
    body2: ActionCreateIpamPrefixListResolverRequest;
  };

  export type DeleteIpamPrefixListResolverRequestParams = {
    body2: ActionDeleteIpamPrefixListResolverRequest;
  };

  export type DescribeIpamPrefixListResolversRequestParams = {
    body2: ActionDescribeIpamPrefixListResolversRequest;
  };

  export type ModifyIpamPrefixListResolverRequestParams = {
    body2: ActionModifyIpamPrefixListResolverRequest;
  };
}
