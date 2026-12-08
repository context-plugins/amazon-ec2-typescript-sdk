import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateIpamPoolRequestSchema,
  type ActionCreateIpamPoolRequest,
} from "../models/action-create-ipam-pool-request.js";
import {
  actionDeleteIpamPoolRequestSchema,
  type ActionDeleteIpamPoolRequest,
} from "../models/action-delete-ipam-pool-request.js";
import {
  actionDescribeIpamPoolsRequestSchema,
  type ActionDescribeIpamPoolsRequest,
} from "../models/action-describe-ipam-pools-request.js";
import {
  actionModifyIpamPoolRequestSchema,
  type ActionModifyIpamPoolRequest,
} from "../models/action-modify-ipam-pool-request.js";
import type { Servers } from "../servers.js";

export class IpamPoolApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Ipam Pool
   *
   * @remarks
   * Create an IP address pool for Amazon VPC IP Address Manager (IPAM). In IPAM, a pool is a
   * collection of contiguous IP addresses CIDRs. Pools enable you to organize your IP addresses
   * according to your routing and security needs. For example, if you have separate routing and
   * security needs for development and production applications, you can create a pool for each. For
   * more information, see Create a top-level pool in the Amazon VPC IPAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIpamPool(
    request: IpamPoolApi.CreateIpamPoolRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateIpamPool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateIpamPoolRequestSchema }],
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
   * Delete Ipam Pool
   *
   * @remarks
   * Delete an IPAM pool. You cannot delete an IPAM pool if there are allocations in it or CIDRs
   * provisioned to it. To release allocations, see ReleaseIpamPoolAllocation. To deprovision pool
   * CIDRs, see DeprovisionIpamPoolCidr. For more information, see Delete a pool in the Amazon VPC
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
  deleteIpamPool(
    request: IpamPoolApi.DeleteIpamPoolRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteIpamPool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteIpamPoolRequestSchema }],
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
   * Describe Ipam Pools
   *
   * @remarks
   * Get information about your IPAM pools.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIpamPools(
    request: IpamPoolApi.DescribeIpamPoolsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeIpamPools"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeIpamPoolsRequestSchema }],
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
   * Modify Ipam Pool
   *
   * @remarks
   * Modify the configurations of an IPAM pool. For more information, see Modify a pool in the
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
  modifyIpamPool(
    request: IpamPoolApi.ModifyIpamPoolRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyIpamPool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyIpamPoolRequestSchema }],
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

export namespace IpamPoolApi {
  export type CreateIpamPoolRequestParams = {
    body2: ActionCreateIpamPoolRequest;
  };

  export type DeleteIpamPoolRequestParams = {
    body2: ActionDeleteIpamPoolRequest;
  };

  export type DescribeIpamPoolsRequestParams = {
    body2: ActionDescribeIpamPoolsRequest;
  };

  export type ModifyIpamPoolRequestParams = {
    body2: ActionModifyIpamPoolRequest;
  };
}
