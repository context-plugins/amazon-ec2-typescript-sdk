import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDescribeSpotInstanceRequestsRequestSchema,
  type ActionDescribeSpotInstanceRequestsRequest,
} from "../models/action-describe-spot-instance-requests-request.js";
import {
  actionRequestSpotInstancesRequestAmazonElasticComputeCloudSpotInstancesApiSchema,
  type ActionRequestSpotInstancesRequestAmazonElasticComputeCloudSpotInstancesApi,
} from "../models/action-request-spot-instances-request-amazon-elastic-compute-cloud-spot-instances-api.js";
import type { Servers } from "../servers.js";

export class SpotInstances {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Spot Instance Requests
   *
   * @remarks
   * Describes the specified Spot Instance requests. You can use DescribeSpotInstanceRequests to
   * find a running Spot Instance by examining the response. If the status of the Spot Instance is
   * fulfilled, the instance ID appears in the response and contains the identifier of the instance.
   * Alternatively, you can use DescribeInstances with a filter to look for instances where the
   * instance lifecycle is spot. We recommend that you set MaxResults to a value between 5 and 1000
   * to limit the number of items returned. This paginates the output, which makes the list more
   * manageable and returns the items faster. If the list of items exceeds your MaxResults value,
   * then that number of items is returned along with a NextToken value that can be passed to a
   * subsequent DescribeSpotInstanceRequests request to retrieve the remaining items. Spot Instance
   * requests are deleted four hours after they are canceled and their instances are terminated.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSpotInstanceRequests(
    request: SpotInstances.DescribeSpotInstanceRequestsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSpotInstanceRequests"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeSpotInstanceRequestsRequestSchema },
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
   * Request Spot Instances
   *
   * @remarks
   * Creates a Spot Instance request. For more information, see Work with Spot Instance in the
   * Amazon EC2 User Guide. We strongly discourage using the RequestSpotInstances API because it is
   * a legacy API with no planned investment. For options for requesting Spot Instances, see Which
   * is the best Spot request method to use? in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  requestSpotInstances2(
    request: SpotInstances.RequestSpotInstances2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RequestSpotInstances"),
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
              schema: actionRequestSpotInstancesRequestAmazonElasticComputeCloudSpotInstancesApiSchema,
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

export namespace SpotInstances {
  export type DescribeSpotInstanceRequestsRequestParams = {
    body2: ActionDescribeSpotInstanceRequestsRequest;
  };

  export type RequestSpotInstances2Request = {
    body2: ActionRequestSpotInstancesRequestAmazonElasticComputeCloudSpotInstancesApi;
  };
}
