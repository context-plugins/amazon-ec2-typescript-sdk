import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAcceptTransitGatewayPeeringAttachmentRequestSchema,
  type ActionAcceptTransitGatewayPeeringAttachmentRequest,
} from "../models/action-accept-transit-gateway-peering-attachment-request.js";
import {
  actionCreateTransitGatewayPeeringAttachmentRequestSchema,
  type ActionCreateTransitGatewayPeeringAttachmentRequest,
} from "../models/action-create-transit-gateway-peering-attachment-request.js";
import {
  actionDeleteTransitGatewayPeeringAttachmentRequestSchema,
  type ActionDeleteTransitGatewayPeeringAttachmentRequest,
} from "../models/action-delete-transit-gateway-peering-attachment-request.js";
import {
  actionDescribeTransitGatewayPeeringAttachmentsRequestSchema,
  type ActionDescribeTransitGatewayPeeringAttachmentsRequest,
} from "../models/action-describe-transit-gateway-peering-attachments-request.js";
import {
  actionRejectTransitGatewayPeeringAttachmentRequestSchema,
  type ActionRejectTransitGatewayPeeringAttachmentRequest,
} from "../models/action-reject-transit-gateway-peering-attachment-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayPeeringAttachmentApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Transit Gateway Peering Attachment
   *
   * @remarks
   * Accepts a transit gateway peering attachment request. The peering attachment must be in the
   * pendingAcceptance state.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  acceptTransitGatewayPeeringAttachment(
    request: TransitGatewayPeeringAttachmentApi.AcceptTransitGatewayPeeringAttachmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AcceptTransitGatewayPeeringAttachment"),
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
              schema: actionAcceptTransitGatewayPeeringAttachmentRequestSchema,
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
   * Create Transit Gateway Peering Attachment
   *
   * @remarks
   * Requests a transit gateway peering attachment between the specified transit gateway (requester)
   * and a peer transit gateway (accepter). The peer transit gateway can be in your account or a
   * different Amazon Web Services account. After you create the peering attachment, the owner of
   * the accepter transit gateway must accept the attachment request.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTransitGatewayPeeringAttachment(
    request: TransitGatewayPeeringAttachmentApi.CreateTransitGatewayPeeringAttachmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTransitGatewayPeeringAttachment"),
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
              schema: actionCreateTransitGatewayPeeringAttachmentRequestSchema,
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
   * Delete Transit Gateway Peering Attachment
   *
   * @remarks
   * Deletes a transit gateway peering attachment.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTransitGatewayPeeringAttachment(
    request: TransitGatewayPeeringAttachmentApi.DeleteTransitGatewayPeeringAttachmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTransitGatewayPeeringAttachment"),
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
              schema: actionDeleteTransitGatewayPeeringAttachmentRequestSchema,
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
   * Describe Transit Gateway Peering Attachments
   *
   * @remarks
   * Describes your transit gateway peering attachments.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTransitGatewayPeeringAttachments(
    request: TransitGatewayPeeringAttachmentApi.DescribeTransitGatewayPeeringAttachmentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTransitGatewayPeeringAttachments"),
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
              schema: actionDescribeTransitGatewayPeeringAttachmentsRequestSchema,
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
   * Reject Transit Gateway Peering Attachment
   *
   * @remarks
   * Rejects a transit gateway peering attachment request.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rejectTransitGatewayPeeringAttachment(
    request: TransitGatewayPeeringAttachmentApi.RejectTransitGatewayPeeringAttachmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RejectTransitGatewayPeeringAttachment"),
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
              schema: actionRejectTransitGatewayPeeringAttachmentRequestSchema,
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

export namespace TransitGatewayPeeringAttachmentApi {
  export type AcceptTransitGatewayPeeringAttachmentRequestParams = {
    body2: ActionAcceptTransitGatewayPeeringAttachmentRequest;
  };

  export type CreateTransitGatewayPeeringAttachmentRequestParams = {
    body2: ActionCreateTransitGatewayPeeringAttachmentRequest;
  };

  export type DeleteTransitGatewayPeeringAttachmentRequestParams = {
    body2: ActionDeleteTransitGatewayPeeringAttachmentRequest;
  };

  export type DescribeTransitGatewayPeeringAttachmentsRequestParams = {
    body2: ActionDescribeTransitGatewayPeeringAttachmentsRequest;
  };

  export type RejectTransitGatewayPeeringAttachmentRequestParams = {
    body2: ActionRejectTransitGatewayPeeringAttachmentRequest;
  };
}
