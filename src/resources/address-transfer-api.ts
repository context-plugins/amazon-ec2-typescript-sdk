import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAcceptAddressTransferRequestSchema,
  type ActionAcceptAddressTransferRequest,
} from "../models/action-accept-address-transfer-request.js";
import {
  actionDescribeAddressTransfersRequestSchema,
  type ActionDescribeAddressTransfersRequest,
} from "../models/action-describe-address-transfers-request.js";
import {
  actionDisableAddressTransferRequestSchema,
  type ActionDisableAddressTransferRequest,
} from "../models/action-disable-address-transfer-request.js";
import {
  actionEnableAddressTransferRequestSchema,
  type ActionEnableAddressTransferRequest,
} from "../models/action-enable-address-transfer-request.js";
import type { Servers } from "../servers.js";

export class AddressTransferApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Address Transfer
   *
   * @remarks
   * Accepts an Elastic IP address transfer. For more information, see Accept a transferred Elastic
   * IP address in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  acceptAddressTransfer(
    request: AddressTransferApi.AcceptAddressTransferRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AcceptAddressTransfer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAcceptAddressTransferRequestSchema }],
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
   * Describe Address Transfers
   *
   * @remarks
   * Describes an Elastic IP address transfer. For more information, see Transfer Elastic IP
   * addresses in the Amazon VPC User Guide. When you transfer an Elastic IP address, there is a
   * two-step handshake between the source and transfer Amazon Web Services accounts. When the
   * source account starts the transfer, the transfer account has seven days to accept the Elastic
   * IP address transfer. During those seven days, the source account can view the pending transfer
   * by using this action. After seven days, the transfer expires and ownership of the Elastic IP
   * address returns to the source account. Accepted transfers are visible to the source account for
   * 14 days after the transfers have been accepted.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAddressTransfers(
    request: AddressTransferApi.DescribeAddressTransfersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAddressTransfers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeAddressTransfersRequestSchema },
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
   * Disable Address Transfer
   *
   * @remarks
   * Disables Elastic IP address transfer. For more information, see Transfer Elastic IP addresses
   * in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableAddressTransfer(
    request: AddressTransferApi.DisableAddressTransferRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableAddressTransfer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDisableAddressTransferRequestSchema }],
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
   * Enable Address Transfer
   *
   * @remarks
   * Enables Elastic IP address transfer. For more information, see Transfer Elastic IP addresses in
   * the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableAddressTransfer(
    request: AddressTransferApi.EnableAddressTransferRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableAddressTransfer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionEnableAddressTransferRequestSchema }],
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

export namespace AddressTransferApi {
  export type AcceptAddressTransferRequestParams = {
    body2: ActionAcceptAddressTransferRequest;
  };

  export type DescribeAddressTransfersRequestParams = {
    body2: ActionDescribeAddressTransfersRequest;
  };

  export type DisableAddressTransferRequestParams = {
    body2: ActionDisableAddressTransferRequest;
  };

  export type EnableAddressTransferRequestParams = {
    body2: ActionEnableAddressTransferRequest;
  };
}
