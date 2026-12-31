import { decodeBase58, encodeBase58, toBeHex } from 'ethers';

/**
 * The Hashflow program on each Solana cluster, and the address it sends
 * Wormhole messages from. The emitter is the program derived address for the
 * seed "emitter", so it has to be updated if the program ID changes:
 *
 * PublicKey.findProgramAddressSync([Buffer.from('emitter')], programId)
 */
export const HASHFLOW_SOLANA_PROGRAM = {
  mainnet: {
    programId: 'CRhtqXk98ATqo1R8gLg7qcpEMuvoPzqD5GNicPPqLMD',
    emitter: 'GjiQSYvR1vT6KuZH7deKBKaQaGaaSCAy65srWCYv7ddf',
  },
  devnet: {
    programId: 'HB3LQRRBZqZWkYXhFgrPbNvXzAhUvQfX2PmFTpcceGg2',
    emitter: 'X5Xa1mcpEAFxwEjNiqpo2Vfq1YCrEuGM3Jq7nhFwAVv',
  },
} as const;

// Decodes a base58 Solana address, which must be exactly 32 bytes.
export function solanaAddressToBytes32(address: string): Buffer {
  const value = decodeBase58(address);
  const hex = value < 1n << 256n ? toBeHex(value, 32) : undefined;

  // Re-encoding catches short addresses, which `toBeHex` would pad.
  if (!hex || encodeBase58(hex) !== address) {
    throw new Error(`Invalid Solana address: ${address}`);
  }

  return Buffer.from(hex.slice(2), 'hex');
}
