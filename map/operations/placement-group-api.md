<!-- Generated file — do not edit; regenerated with the SDK. -->

# PlacementGroupApi — operations

Accessor: `client.placementGroupApi` · Source: `src/resources/placement-group-api.ts` · 3 operations · Request types: namespace `PlacementGroupApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPlacementGroup

- **Signature**: `createPlacementGroup(request: PlacementGroupApi.CreatePlacementGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreatePlacementGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PlacementGroupApi.CreatePlacementGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreatePlacementGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreatePlacementGroupRequest` | `actionCreatePlacementGroupRequestSchema` | `src/models/action-create-placement-group-request.ts` |

### deletePlacementGroup

- **Signature**: `deletePlacementGroup(request: PlacementGroupApi.DeletePlacementGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeletePlacementGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PlacementGroupApi.DeletePlacementGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeletePlacementGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeletePlacementGroupRequest` | `actionDeletePlacementGroupRequestSchema` | `src/models/action-delete-placement-group-request.ts` |

### describePlacementGroups

- **Signature**: `describePlacementGroups(request: PlacementGroupApi.DescribePlacementGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribePlacementGroups`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PlacementGroupApi.DescribePlacementGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribePlacementGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribePlacementGroupsRequest` | `actionDescribePlacementGroupsRequestSchema` | `src/models/action-describe-placement-groups-request.ts` |

