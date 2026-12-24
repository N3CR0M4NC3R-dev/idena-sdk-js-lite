import {
  privateKeyToAddress,
  privateKeyToPublicKey,
  publicKeyToAddress,
  sender,
  senderPubKey,
  sign,
} from './crypto';
import { hexToUint8Array, toHexString } from './utils';

describe('crypto utils', () => {
  it('private key converting', () => {
    const key =
      '0944f35092d231c25a9a04f3495a976ae2d94eb3d28cc4a027f92ce9603d84b3';
    const pubKey =
      '04a870f2073139a7c750e0f0bb5d4ee4a3daa0b60911783106e730891cbca957686704a2791407793414eb3ed788a83a5b25d093d2d060c49008ebed74f2544cec';
    const address = '0xf988c3e9c389b96a76f05e99af7152d902af75cd';

    expect(privateKeyToPublicKey(key)).toBe(pubKey);
    expect(privateKeyToAddress(key)).toBe(address);
  });
});

// Made by version 0.3.0, which used secp256k1 (libsecp256k1) and js-sha3: what is signed, and who is recovered from a
// signature, must stay the same.
describe('signatures', () => {
  const key =
    '0944f35092d231c25a9a04f3495a976ae2d94eb3d28cc4a027f92ce9603d84b3';
  const address = '0xf988c3e9c389b96a76f05e99af7152d902af75cd';
  const data = [1, 2, 3];
  const signature =
    'c51f2f5fa211499ab88dc067da9d02d4d74c86af3a6ab8cb78d72b93f5e5c64c3e96c803896c4c50a3c88df2ca46a8b77e19e3427b6f6d2ddf939bd2b4080f2800';

  it.each([
    [
      [],
      '0ba08ee2773da97b2dac26a081bc78fc3d47c6eeb253af8caa14ccd26c53148a47353a23304daabbd88dfbcd1ab21083b9668d8128431ae84bafe770734e18e101',
    ],
    [data, signature],
    [
      [...new TextEncoder().encode('Idena γειά')],
      '6ef96e2a4f66489ff3dd387562fd1aad4aff8223e7a15a9de1b741220272b8a661cb2b572cc6a1acc5c88570df23663ff006cc455f628f1f2c67d74f5d4b1f9201',
    ],
  ])('are the same as before for %j', (bytes, expected) => {
    expect(toHexString(sign(bytes, key), false)).toBe(expected);
    expect(
      toHexString(sign(new Uint8Array(bytes), hexToUint8Array(key)), false),
    ).toBe(expected);
    expect(sender(bytes, hexToUint8Array(expected))).toBe(address);
    expect(
      toHexString(senderPubKey(bytes, hexToUint8Array(expected)), false),
    ).toBe(privateKeyToPublicKey(key));
  });

  // The node accepts these, so their sender must be readable, although sign() never makes one.
  it('with a high S give their sender', () => {
    const highS =
      'c51f2f5fa211499ab88dc067da9d02d4d74c86af3a6ab8cb78d72b93f5e5c64cc16937fc7693b3af5c37720d35b957473c94f9a433d9330de03ec2ba1c2e321901';

    expect(sender(data, hexToUint8Array(highS))).toBe(address);
  });

  it('of other data give another sender', () => {
    expect(sender([1, 2, 4], hexToUint8Array(signature))).not.toBe(address);
  });

  it.each([
    ['empty', ''],
    ['too short', signature.slice(2)],
    ['too long', `00${signature}`],
    ['with recovery id 4', `${signature.slice(0, -2)}04`],
    ['all zeros', '00'.repeat(65)],
    ['above the curve order', 'ff'.repeat(64) + '00'],
  ])('that are invalid throw: %s', (_name, invalid) => {
    expect(() => sender(data, hexToUint8Array(invalid))).toThrow();
  });
});

describe('invalid private keys', () => {
  it.each([
    ['zero', '00'.repeat(32)],
    [
      'the curve order',
      'fffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141',
    ],
    ['too short', '11'.repeat(31)],
    ['too long', '11'.repeat(33)],
  ])('throw: %s', (_name, invalid) => {
    expect(() => privateKeyToPublicKey(invalid)).toThrow();
    expect(() => privateKeyToAddress(invalid)).toThrow();
    expect(() => sign([1, 2, 3], invalid)).toThrow();
  });
});

describe('publicKeyToAddress', () => {
  it('takes hex, bytes and arrays', () => {
    const pubKey =
      '04a870f2073139a7c750e0f0bb5d4ee4a3daa0b60911783106e730891cbca957686704a2791407793414eb3ed788a83a5b25d093d2d060c49008ebed74f2544cec';
    const address = 'f988c3e9c389b96a76f05e99af7152d902af75cd';

    expect(publicKeyToAddress(pubKey)).toBe(`0x${address}`);
    expect(publicKeyToAddress(hexToUint8Array(pubKey), false)).toBe(address);
    expect(publicKeyToAddress([...hexToUint8Array(pubKey)], false)).toBe(
      address,
    );
  });
});
