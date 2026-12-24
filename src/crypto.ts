import { secp256k1 } from '@noble/curves/secp256k1';
import { keccak_256 } from '@noble/hashes/sha3';
import { hexToUint8Array, toHexString } from './utils';

function getKeyArray(key: Uint8Array | number[] | string): Uint8Array {
  return typeof key === 'string' ? hexToUint8Array(key) : new Uint8Array(key);
}

export function privateKeyToPublicKey(
  key: Uint8Array | number[] | string,
  withPrefix = false,
) {
  const pubKey = secp256k1.getPublicKey(getKeyArray(key), false);
  return toHexString(pubKey, withPrefix);
}

export function publicKeyToAddress(
  publicKey: Uint8Array | number[] | string,
  withPrefix = true,
) {
  return toHexString(
    keccak_256(getKeyArray(publicKey).slice(1)).slice(12),
    withPrefix,
  );
}

export function privateKeyToAddress(
  key: Uint8Array | number[] | string,
  withPrefix = true,
) {
  if (!key) {
    return '0x0000000000000000000000000000000000000000';
  }

  const pubKey = secp256k1.getPublicKey(getKeyArray(key), false);

  return publicKeyToAddress(pubKey, withPrefix);
}

export function senderPubKey(
  data: Uint8Array | number[],
  signature: Uint8Array | number[],
) {
  // The 64-byte signature (r, s), then the recovery id.
  return secp256k1.Signature.fromBytes(
    new Uint8Array(signature).slice(0, -1),
    'compact',
  )
    .addRecoveryBit(Number(signature[signature.length - 1]))
    .recoverPublicKey(keccak_256(new Uint8Array(data)))
    .toBytes(false);
}

export function sender(
  data: Uint8Array | number[],
  signature: Uint8Array | number[],
  withPrefix = true,
) {
  const pubKey = senderPubKey(data, signature);
  return publicKeyToAddress(pubKey, withPrefix);
}

export function sign(
  data: Uint8Array | number[],
  key: Uint8Array | number[] | string,
): Uint8Array {
  // Deterministic (RFC 6979) and low-S. The data is hashed here, with keccak.
  const signature = secp256k1.sign(
    keccak_256(new Uint8Array(data)),
    getKeyArray(key),
    { lowS: true, prehash: false },
  );

  return new Uint8Array([...signature.toBytes('compact'), signature.recovery]);
}
