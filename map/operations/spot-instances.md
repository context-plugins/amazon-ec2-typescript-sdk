<!-- Generated file — do not edit; regenerated with the SDK. -->

# SpotInstances — operations

Accessor: `client.spotInstances` · Source: `src/resources/spot-instances.ts` · 2 operations · Request types: namespace `SpotInstances`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeSpotInstanceRequests

- **Signature**: `describeSpotInstanceRequests(request: SpotInstances.DescribeSpotInstanceRequestsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSpotInstanceRequests`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SpotInstances.DescribeSpotInstanceRequestsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSpotInstanceRequestsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSpotInstanceRequestsRequest` | `actionDescribeSpotInstanceRequestsRequestSchema` | `src/models/action-describe-spot-instance-requests-request.ts` |

### requestSpotInstances2

- **Signature**: `requestSpotInstances2(request: SpotInstances.RequestSpotInstances2Request, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RequestSpotInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SpotInstances.RequestSpotInstances2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRequestSpotInstancesRequestAmazonElasticComputeCloudSpotInstancesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRequestSpotInstancesRequestAmazonElasticComputeCloudSpotInstancesApi` | `actionRequestSpotInstancesRequestAmazonElasticComputeCloudSpotInstancesApiSchema` | `src/models/action-request-spot-instances-request-amazon-elastic-compute-cloud-spot-instances-api.ts` |

