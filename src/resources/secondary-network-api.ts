import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateSecondaryNetworkRequestSchema,
  type ActionCreateSecondaryNetworkRequest,
} from "../models/action-create-secondary-network-request.js";
import {
  actionDeleteSecondaryNetworkRequestSchema,
  type ActionDeleteSecondaryNetworkRequest,
} from "../models/action-delete-secondary-network-request.js";
import {
  actionDescribeSecondaryNetworksRequestSchema,
  type ActionDescribeSecondaryNetworksRequest,
} from "../models/action-describe-secondary-networks-request.js";
import type { Servers } from "../servers.js";

export class SecondaryNetworkApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Secondary Network
   *
   * @remarks
   * Creates a secondary network. The allowed size for a secondary network CIDR block is between /28
   * netmask (16 IP addresses) and /12 netmask (1,048,576 IP addresses).
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSecondaryNetwork(
    request: SecondaryNetworkApi.CreateSecondaryNetworkRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateSecondaryNetwork"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateSecondaryNetworkRequestSchema }],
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
   * Delete Secondary Network
   *
   * @remarks
   * Deletes a secondary network. You must delete all secondary subnets in the secondary network
   * before you can delete the secondary network.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSecondaryNetwork(
    request: SecondaryNetworkApi.DeleteSecondaryNetworkRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteSecondaryNetwork"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteSecondaryNetworkRequestSchema }],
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
   * Describe Secondary Networks
   *
   * @remarks
   * Describes one or more secondary networks.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSecondaryNetworks(
    request: SecondaryNetworkApi.DescribeSecondaryNetworksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSecondaryNetworks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeSecondaryNetworksRequestSchema },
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

export namespace SecondaryNetworkApi {
  export type CreateSecondaryNetworkRequestParams = {
    body2: ActionCreateSecondaryNetworkRequest;
  };

  export type DeleteSecondaryNetworkRequestParams = {
    body2: ActionDeleteSecondaryNetworkRequest;
  };

  export type DescribeSecondaryNetworksRequestParams = {
    body2: ActionDescribeSecondaryNetworksRequest;
  };
}
