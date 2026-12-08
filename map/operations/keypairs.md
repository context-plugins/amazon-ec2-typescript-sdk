<!-- Generated file — do not edit; regenerated with the SDK. -->

# Keypairs — operations

Accessor: `client.keypairs` · Source: `src/resources/keypairs.ts` · 4 operations · Request types: namespace `Keypairs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createKeyPair

- **Signature**: `createKeyPair(request: Keypairs.CreateKeyPairRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateKeyPair`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Keypairs.CreateKeyPairRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateKeyPairRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateKeyPairRequest` | `actionCreateKeyPairRequestSchema` | `src/models/action-create-key-pair-request.ts` |

### deleteKeyPair

- **Signature**: `deleteKeyPair(request: Keypairs.DeleteKeyPairRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteKeyPair`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Keypairs.DeleteKeyPairRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteKeyPairRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteKeyPairRequest` | `actionDeleteKeyPairRequestSchema` | `src/models/action-delete-key-pair-request.ts` |

### describeKeyPairs

- **Signature**: `describeKeyPairs(request: Keypairs.DescribeKeyPairsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeKeyPairs`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Keypairs.DescribeKeyPairsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeKeyPairsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeKeyPairsRequest` | `actionDescribeKeyPairsRequestSchema` | `src/models/action-describe-key-pairs-request.ts` |

### importKeyPair

- **Signature**: `importKeyPair(request: Keypairs.ImportKeyPairRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ImportKeyPair`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Keypairs.ImportKeyPairRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionImportKeyPairRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionImportKeyPairRequest` | `actionImportKeyPairRequestSchema` | `src/models/action-import-key-pair-request.ts` |

