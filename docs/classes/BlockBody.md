[**idena-sdk-js-lite**](../README.md)

***

[idena-sdk-js-lite](../README.md) / BlockBody

# Class: BlockBody

Defined in: [models/blocks/blockBody.ts:9](https://github.com/N3CR0M4NC3R-dev/idena-sdk-js-lite/blob/master/src/models/blocks/blockBody.ts#L9)

## Constructors

### Constructor

> **new BlockBody**(`init?`): `BlockBody`

Defined in: [models/blocks/blockBody.ts:12](https://github.com/N3CR0M4NC3R-dev/idena-sdk-js-lite/blob/master/src/models/blocks/blockBody.ts#L12)

#### Parameters

##### init?

`Partial`\<\{ `transactions`: [`Transaction`](Transaction.md)[]; \}\>

#### Returns

`BlockBody`

## Accessors

### transactions

#### Get Signature

> **get** **transactions**(): [`Transaction`](Transaction.md)[]

Defined in: [models/blocks/blockBody.ts:24](https://github.com/N3CR0M4NC3R-dev/idena-sdk-js-lite/blob/master/src/models/blocks/blockBody.ts#L24)

##### Returns

[`Transaction`](Transaction.md)[]

#### Set Signature

> **set** **transactions**(`transactions`): `void`

Defined in: [models/blocks/blockBody.ts:20](https://github.com/N3CR0M4NC3R-dev/idena-sdk-js-lite/blob/master/src/models/blocks/blockBody.ts#L20)

##### Parameters

###### transactions

[`Transaction`](Transaction.md)[]

##### Returns

`void`

## Methods

### fromBytes()

> **fromBytes**(`bytes`): `BlockBody`

Defined in: [models/blocks/blockBody.ts:40](https://github.com/N3CR0M4NC3R-dev/idena-sdk-js-lite/blob/master/src/models/blocks/blockBody.ts#L40)

#### Parameters

##### bytes

`Uint8Array`

#### Returns

`BlockBody`

***

### fromHex()

> **fromHex**(`hex`): `BlockBody`

Defined in: [models/blocks/blockBody.ts:36](https://github.com/N3CR0M4NC3R-dev/idena-sdk-js-lite/blob/master/src/models/blocks/blockBody.ts#L36)

#### Parameters

##### hex

`string`

#### Returns

`BlockBody`

***

### fromBytes()

> `static` **fromBytes**(`bytes`): `BlockBody`

Defined in: [models/blocks/blockBody.ts:32](https://github.com/N3CR0M4NC3R-dev/idena-sdk-js-lite/blob/master/src/models/blocks/blockBody.ts#L32)

#### Parameters

##### bytes

`Uint8Array`

#### Returns

`BlockBody`

***

### fromHex()

> `static` **fromHex**(`hex`): `BlockBody`

Defined in: [models/blocks/blockBody.ts:28](https://github.com/N3CR0M4NC3R-dev/idena-sdk-js-lite/blob/master/src/models/blocks/blockBody.ts#L28)

#### Parameters

##### hex

`string`

#### Returns

`BlockBody`
