import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDescribeFpgaImageAttributeRequestSchema,
  type ActionDescribeFpgaImageAttributeRequest,
} from "../models/action-describe-fpga-image-attribute-request.js";
import {
  actionModifyFpgaImageAttributeRequestSchema,
  type ActionModifyFpgaImageAttributeRequest,
} from "../models/action-modify-fpga-image-attribute-request.js";
import {
  actionResetFpgaImageAttributeRequestSchema,
  type ActionResetFpgaImageAttributeRequest,
} from "../models/action-reset-fpga-image-attribute-request.js";
import type { Servers } from "../servers.js";

export class FpgaImageAttributeApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Fpga Image Attribute
   *
   * @remarks
   * Describes the specified attribute of the specified Amazon FPGA Image (AFI).
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFpgaImageAttribute(
    request: FpgaImageAttributeApi.DescribeFpgaImageAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeFpgaImageAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeFpgaImageAttributeRequestSchema },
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
   * Modify Fpga Image Attribute
   *
   * @remarks
   * Modifies the specified attribute of the specified Amazon FPGA Image (AFI).
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyFpgaImageAttribute(
    request: FpgaImageAttributeApi.ModifyFpgaImageAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyFpgaImageAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyFpgaImageAttributeRequestSchema },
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
   * Reset Fpga Image Attribute
   *
   * @remarks
   * Resets the specified attribute of the specified Amazon FPGA Image (AFI) to its default value.
   * You can only reset the load permission attribute.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resetFpgaImageAttribute(
    request: FpgaImageAttributeApi.ResetFpgaImageAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ResetFpgaImageAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionResetFpgaImageAttributeRequestSchema }],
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

export namespace FpgaImageAttributeApi {
  export type DescribeFpgaImageAttributeRequestParams = {
    body2: ActionDescribeFpgaImageAttributeRequest;
  };

  export type ModifyFpgaImageAttributeRequestParams = {
    body2: ActionModifyFpgaImageAttributeRequest;
  };

  export type ResetFpgaImageAttributeRequestParams = {
    body2: ActionResetFpgaImageAttributeRequest;
  };
}
