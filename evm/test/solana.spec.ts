import { expect } from 'chai';

import { solanaAddressToBytes32 } from '../tasks/solana';

describe('Solana addresses', () => {
  it('should decode an address to 32 bytes', () => {
    expect(
      solanaAddressToBytes32(
        'GjiQSYvR1vT6KuZH7deKBKaQaGaaSCAy65srWCYv7ddf',
      ).toString('hex'),
    ).to.equal(
      'e9d083817e22d8b2497c63e9f64f09cc64af9a502709ea54ab0d517539a9633e',
    );
  });

  it('should keep leading zero bytes', () => {
    expect(solanaAddressToBytes32('1'.repeat(32)).toString('hex')).to.equal(
      '00'.repeat(32),
    );
  });

  it('should reject addresses that are not 32 bytes', () => {
    for (const address of ['', '2', '1'.repeat(33), 'z'.repeat(44)]) {
      expect(() => solanaAddressToBytes32(address)).to.throw(
        'Invalid Solana address',
      );
    }
  });
});
