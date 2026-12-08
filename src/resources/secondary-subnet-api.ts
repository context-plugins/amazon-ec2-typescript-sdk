import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateSecondarySubnetRequestSchema,
  type ActionCreateSecondarySubnetRequest,
} from "../models/action-create-secondary-subnet-request.js";
import {
  actionDeleteSecondarySubnetRequestSchema,
  type ActionDeleteSecondarySubnetRequest,
} from "../models/action-delete-secondary-subnet-request.js";
import {
  actionDescribeSecondarySubnetsRequestSchema,
  type ActionDescribeSecondarySubnetsRequest,
} from "../models/action-describe-secondary-subnets-request.js";
import type { Servers } from "../servers.js";

export class SecondarySubnetApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Secondary Subnet
   *
   * @remarks
   * Creates a secondary subnet in a secondary network. A secondary subnet CIDR block must not
   * overlap with the CIDR block of an existing secondary subnet in the secondary network. After you
   * create a secondary subnet, you can't change its CIDR block. The allowed size for a secondary
   * subnet CIDR block is between /28 netmask (16 IP addresses) and /12 netmask (1,048,576 IP
   * addresses). Amazon reserves the first four IP addresses and the last IP address in each
   * secondary subnet for internal use.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSecondarySubnet(
    request: SecondarySubnetApi.CreateSecondarySubnetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateSecondarySubnet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateSecondarySubnetRequestSchema }],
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
   * Delete Secondary Subnet
   *
   * @remarks
   * Deletes a secondary subnet. A secondary subnet must not contain any secondary interfaces prior
   * to deletion.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSecondarySubnet(
    request: SecondarySubnetApi.DeleteSecondarySubnetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteSecondarySubnet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteSecondarySubnetRequestSchema }],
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
   * Describe Secondary Subnets
   *
   * @remarks
   * Describes one or more of your secondary subnets.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSecondarySubnets(
    request: SecondarySubnetApi.DescribeSecondarySubnetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSecondarySubnets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeSecondarySubnetsRequestSchema },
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

export namespace SecondarySubnetApi {
  export type CreateSecondarySubnetRequestParams = {
    body2: ActionCreateSecondarySubnetRequest;
  };

  export type DeleteSecondarySubnetRequestParams = {
    body2: ActionDeleteSecondarySubnetRequest;
  };

  export type DescribeSecondarySubnetsRequestParams = {
    body2: ActionDescribeSecondarySubnetsRequest;
  };
}
