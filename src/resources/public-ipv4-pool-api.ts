import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreatePublicIpv4PoolRequestSchema,
  type ActionCreatePublicIpv4PoolRequest,
} from "../models/action-create-public-ipv4-pool-request.js";
import {
  actionDeletePublicIpv4PoolRequestSchema,
  type ActionDeletePublicIpv4PoolRequest,
} from "../models/action-delete-public-ipv4-pool-request.js";
import {
  actionDescribePublicIpv4PoolsRequestSchema,
  type ActionDescribePublicIpv4PoolsRequest,
} from "../models/action-describe-public-ipv4-pools-request.js";
import type { Servers } from "../servers.js";

export class PublicIpv4PoolApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Public Ipv4Pool
   *
   * @remarks
   * Creates a public IPv4 address pool. A public IPv4 pool is an EC2 IP address pool required for
   * the public IPv4 CIDRs that you own and bring to Amazon Web Services to manage with IPAM. IPv6
   * addresses you bring to Amazon Web Services, however, use IPAM pools only. To monitor the status
   * of pool creation, use DescribePublicIpv4Pools.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPublicIpv4Pool(
    request: PublicIpv4PoolApi.CreatePublicIpv4PoolRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreatePublicIpv4Pool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreatePublicIpv4PoolRequestSchema }],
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
   * Delete Public Ipv4Pool
   *
   * @remarks
   * Delete a public IPv4 pool. A public IPv4 pool is an EC2 IP address pool required for the public
   * IPv4 CIDRs that you own and bring to Amazon Web Services to manage with IPAM. IPv6 addresses
   * you bring to Amazon Web Services, however, use IPAM pools only.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePublicIpv4Pool(
    request: PublicIpv4PoolApi.DeletePublicIpv4PoolRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeletePublicIpv4Pool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeletePublicIpv4PoolRequestSchema }],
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
   * Describe Public Ipv4Pools
   *
   * @remarks
   * Describes the specified IPv4 address pools.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describePublicIpv4Pools(
    request: PublicIpv4PoolApi.DescribePublicIpv4PoolsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribePublicIpv4Pools"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribePublicIpv4PoolsRequestSchema }],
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

export namespace PublicIpv4PoolApi {
  export type CreatePublicIpv4PoolRequestParams = {
    body2: ActionCreatePublicIpv4PoolRequest;
  };

  export type DeletePublicIpv4PoolRequestParams = {
    body2: ActionDeletePublicIpv4PoolRequest;
  };

  export type DescribePublicIpv4PoolsRequestParams = {
    body2: ActionDescribePublicIpv4PoolsRequest;
  };
}
