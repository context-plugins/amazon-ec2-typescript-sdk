import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateFpgaImageRequestSchema,
  type ActionCreateFpgaImageRequest,
} from "../models/action-create-fpga-image-request.js";
import {
  actionDeleteFpgaImageRequestSchema,
  type ActionDeleteFpgaImageRequest,
} from "../models/action-delete-fpga-image-request.js";
import {
  actionDescribeFpgaImagesRequestSchema,
  type ActionDescribeFpgaImagesRequest,
} from "../models/action-describe-fpga-images-request.js";
import type { Servers } from "../servers.js";

export class FpgaImageApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Fpga Image
   *
   * @remarks
   * Creates an Amazon FPGA Image (AFI) from the specified design checkpoint (DCP). The create
   * operation is asynchronous. To verify that the AFI was successfully created and is ready for
   * use, check the output logs. An AFI contains the FPGA bitstream that is ready to download to an
   * FPGA. You can securely deploy an AFI on multiple FPGA-accelerated instances. For more
   * information, see the Amazon Web Services FPGA Hardware Development Kit.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFpgaImage(
    request: FpgaImageApi.CreateFpgaImageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateFpgaImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateFpgaImageRequestSchema }],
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
   * Delete Fpga Image
   *
   * @remarks
   * Deletes the specified Amazon FPGA Image (AFI).
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFpgaImage(
    request: FpgaImageApi.DeleteFpgaImageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteFpgaImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteFpgaImageRequestSchema }],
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
   * Describe Fpga Images
   *
   * @remarks
   * Describes the Amazon FPGA Images (AFIs) available to you. These include public AFIs, private
   * AFIs that you own, and AFIs owned by other Amazon Web Services accounts for which you have load
   * permissions.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFpgaImages(
    request: FpgaImageApi.DescribeFpgaImagesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeFpgaImages"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeFpgaImagesRequestSchema }],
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

export namespace FpgaImageApi {
  export type CreateFpgaImageRequestParams = {
    body2: ActionCreateFpgaImageRequest;
  };

  export type DeleteFpgaImageRequestParams = {
    body2: ActionDeleteFpgaImageRequest;
  };

  export type DescribeFpgaImagesRequestParams = {
    body2: ActionDescribeFpgaImagesRequest;
  };
}
