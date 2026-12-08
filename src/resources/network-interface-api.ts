import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAttachNetworkInterfaceRequestSchema,
  type ActionAttachNetworkInterfaceRequest,
} from "../models/action-attach-network-interface-request.js";
import {
  actionCreateNetworkInterfaceRequestSchema,
  type ActionCreateNetworkInterfaceRequest,
} from "../models/action-create-network-interface-request.js";
import {
  actionDeleteNetworkInterfaceRequestSchema,
  type ActionDeleteNetworkInterfaceRequest,
} from "../models/action-delete-network-interface-request.js";
import {
  actionDescribeNetworkInterfacesRequestSchema,
  type ActionDescribeNetworkInterfacesRequest,
} from "../models/action-describe-network-interfaces-request.js";
import {
  actionDetachNetworkInterfaceRequestSchema,
  type ActionDetachNetworkInterfaceRequest,
} from "../models/action-detach-network-interface-request.js";
import type { Servers } from "../servers.js";

export class NetworkInterfaceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Network Interface
   *
   * @remarks
   * Attaches a network interface to an instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  attachNetworkInterface(
    request: NetworkInterfaceApi.AttachNetworkInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AttachNetworkInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAttachNetworkInterfaceRequestSchema }],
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
   * Create Network Interface
   *
   * @remarks
   * Creates a network interface in the specified subnet. The number of IP addresses you can assign
   * to a network interface varies by instance type. For more information about network interfaces,
   * see Elastic network interfaces in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createNetworkInterface(
    request: NetworkInterfaceApi.CreateNetworkInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateNetworkInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateNetworkInterfaceRequestSchema }],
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
   * Delete Network Interface
   *
   * @remarks
   * Deletes the specified network interface. You must detach the network interface before you can
   * delete it.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteNetworkInterface(
    request: NetworkInterfaceApi.DeleteNetworkInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteNetworkInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteNetworkInterfaceRequestSchema }],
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
   * Describe Network Interfaces
   *
   * @remarks
   * Describes the specified network interfaces or all your network interfaces. If you have a large
   * number of network interfaces, the operation fails unless you use pagination or one of the
   * following filters: group-id, mac-address, private-dns-name, private-ip-address, subnet-id, or
   * vpc-id. We strongly recommend using only paginated requests. Unpaginated requests are
   * susceptible to throttling and timeouts.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeNetworkInterfaces(
    request: NetworkInterfaceApi.DescribeNetworkInterfacesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeNetworkInterfaces"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeNetworkInterfacesRequestSchema },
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
   * Detach Network Interface
   *
   * @remarks
   * Detaches a network interface from an instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detachNetworkInterface(
    request: NetworkInterfaceApi.DetachNetworkInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetachNetworkInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDetachNetworkInterfaceRequestSchema }],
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

export namespace NetworkInterfaceApi {
  export type AttachNetworkInterfaceRequestParams = {
    body2: ActionAttachNetworkInterfaceRequest;
  };

  export type CreateNetworkInterfaceRequestParams = {
    body2: ActionCreateNetworkInterfaceRequest;
  };

  export type DeleteNetworkInterfaceRequestParams = {
    body2: ActionDeleteNetworkInterfaceRequest;
  };

  export type DescribeNetworkInterfacesRequestParams = {
    body2: ActionDescribeNetworkInterfacesRequest;
  };

  export type DetachNetworkInterfaceRequestParams = {
    body2: ActionDetachNetworkInterfaceRequest;
  };
}
