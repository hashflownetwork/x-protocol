/// <reference types="node" preserve="true" />
export const MAIN_NETWORK_NAMES = [
  'ethereum',
  'optimism',
  'arbitrum',
  'polygon',
  'bnb',
  'avalanche',
  'base',
] as const;

export const TEST_NETWORK_NAMES = ['bnb-testnet', 'sepolia'] as const;

export const WORMHOLE_NETWORK_NAMES = ['wormhole1', 'wormhole2'] as const;

export const NETWORK_NAMES = [
  ...MAIN_NETWORK_NAMES,
  ...TEST_NETWORK_NAMES,
] as const;

export const NETWORK_NAMES_EXTENDED = [
  ...NETWORK_NAMES,
  ...WORMHOLE_NETWORK_NAMES,
  'localhost',
] as const;

export type NetworkName = (typeof NETWORK_NAMES)[number];

export type NetworkNameExtended =
  NetworkName | (typeof WORMHOLE_NETWORK_NAMES)[number] | 'localhost';

type MainnetChainId = 1 | 137 | 56 | 42161 | 10 | 43114 | 8453;
type TestnetChainId = 97 | 11155111;

export type ChainId = MainnetChainId | TestnetChainId;

export type ChainIdExtended = ChainId | 1337 | 31337 | 1397 | 1338;

export const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000';

interface NetworkConfigBase {
  nativeTokenSymbol: string;
  nativeTokenName: string;
  nativeTokenDecimals: number;
  hashflowChainId: number;
  testTokens: boolean;
  weth?: string;
  wormholeEndpoint?: string;
  wormholeChainId?: number;
  wormholeConsistency?: number;
  wormholeFastConsistency?: number;
  layerZeroEndpoint?: string;
  layerZeroChainId?: number;
  layerZeroNonceContract?: string;
}

export type NetworkConfig = NetworkConfigBase & {
  name: NetworkName;
  chainId: ChainId;
};

export type NetworkConfigExtended = NetworkConfigBase & {
  name: NetworkNameExtended;
  chainId: ChainIdExtended;
};

export const LOCALHOST = {
  chainId: 31337,
  name: 'localhost',
  nativeTokenSymbol: 'ETH',
  nativeTokenName: 'Ether',
  nativeTokenDecimals: 18,
  hashflowChainId: 31337,
  testTokens: true,
} as const;

// Mainnets.

export const ETHEREUM = {
  chainId: 1,
  name: 'ethereum',
  nativeTokenSymbol: 'ETH',
  nativeTokenName: 'Ether',
  nativeTokenDecimals: 18,
  hashflowChainId: 1,
  testTokens: false,
  weth: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
  layerZeroEndpoint: '0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675',
  layerZeroChainId: 101,
  layerZeroNonceContract: '0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068',
  wormholeChainId: 2,
  wormholeEndpoint: '0x98f3c9e6E3fAce36bAAd05FE09d375Ef1464288B',
  wormholeConsistency: 1,
  wormholeFastConsistency: 200,
} as const;

export const ARBITRUM = {
  chainId: 42161,
  name: 'arbitrum',
  nativeTokenSymbol: 'ETH',
  nativeTokenName: 'Ether',
  nativeTokenDecimals: 18,
  hashflowChainId: 2,
  testTokens: false,
  weth: '0x82af49447d8a07e3bd95bd0d56f35241523fbab1',
  layerZeroEndpoint: '0x3c2269811836af69497E5F486A85D7316753cf62',
  layerZeroChainId: 110,
  layerZeroNonceContract: '0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068',
  wormholeChainId: 23,
  wormholeEndpoint: '0xa5f208e072434bC67592E4C49C1B991BA79BCA46',
  wormholeConsistency: 1,
  wormholeFastConsistency: 200,
} as const;

export const OPTIMISM = {
  chainId: 10,
  name: 'optimism',
  nativeTokenSymbol: 'ETH',
  nativeTokenName: 'Ether',
  nativeTokenDecimals: 18,
  hashflowChainId: 3,
  testTokens: false,
  weth: '0x4200000000000000000000000000000000000006',
  layerZeroEndpoint: '0x3c2269811836af69497E5F486A85D7316753cf62',
  layerZeroChainId: 111,
  layerZeroNonceContract: '0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068',
  wormholeChainId: 24,
  wormholeConsistency: 1,
  wormholeEndpoint: '0xEe91C335eab126dF5fDB3797EA9d6aD93aeC9722',
} as const;

export const AVALANCHE = {
  chainId: 43114,
  name: 'avalanche',
  nativeTokenSymbol: 'AVAX',
  nativeTokenName: 'Avax',
  nativeTokenDecimals: 18,
  hashflowChainId: 4,
  testTokens: false,
  weth: '0xb31f66aa3c1e785363f0875a1b74e27b85fd66c7',
  layerZeroEndpoint: '0x3c2269811836af69497E5F486A85D7316753cf62',
  layerZeroChainId: 106,
  layerZeroNonceContract: '0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068',
  wormholeChainId: 6,
  wormholeEndpoint: '0x54a8e5f9c4CbA08F9943965859F6c34eAF03E26c',
  wormholeConsistency: 1,
} as const;

export const POLYGON = {
  chainId: 137,
  name: 'polygon',
  nativeTokenSymbol: 'MATIC',
  nativeTokenName: 'Matic',
  nativeTokenDecimals: 18,
  hashflowChainId: 5,
  testTokens: false,
  weth: '0x0d500b1d8e8ef31e21c99d1db9a6444d3adf1270',
  layerZeroEndpoint: '0x3c2269811836af69497E5F486A85D7316753cf62',
  layerZeroChainId: 109,
  layerZeroNonceContract: '0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068',
  wormholeChainId: 5,
  wormholeEndpoint: '0x7A4B5a56256163F07b2C80A7cA55aBE66c4ec4d7',
  wormholeConsistency: 1,

  // For Polygon, there is no "safe" value. We use "instant".
  wormholeFastConsistency: 200,
} as const;

export const BNB = {
  chainId: 56,
  name: 'bnb',
  nativeTokenSymbol: 'BNB',
  nativeTokenName: 'BNB',
  nativeTokenDecimals: 18,
  hashflowChainId: 6,
  testTokens: false,
  weth: '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c',
  layerZeroEndpoint: '0x3c2269811836af69497E5F486A85D7316753cf62',
  layerZeroChainId: 102,
  layerZeroNonceContract: '0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068',
  wormholeChainId: 4,
  wormholeEndpoint: '0x98f3c9e6E3fAce36bAAd05FE09d375Ef1464288B',
  wormholeConsistency: 15,
} as const;

export const BASE = {
  chainId: 8453,
  name: 'base',
  nativeTokenSymbol: 'ETH',
  nativeTokenName: 'Ether',
  nativeTokenDecimals: 18,
  hashflowChainId: 7,
  testTokens: false,
  weth: '0x4200000000000000000000000000000000000006',
  wormholeChainId: 30,
  wormholeEndpoint: '0xbebdb6C8ddC678FfA9f8748f85C815C556Dd8ac6',
  wormholeConsistency: 1,
  wormholeFastConsistency: 200,
} as const;

// Testnets.

export const BNB_TESTNET = {
  chainId: 97,
  name: 'bnb-testnet',
  nativeTokenSymbol: 'BNB',
  nativeTokenName: 'BNB',
  nativeTokenDecimals: 18,
  hashflowChainId: 104,
  testTokens: false,
  weth: '0xae13d989dac2f0debff460ac112a837c89baa7cd',
  layerZeroEndpoint: '0x6Fcb97553D41516Cb228ac03FdC8B9a0a9df04A1',
  layerZeroChainId: 10102,
  layerZeroNonceContract: '0x318b10788404E23dE2e02d52fA1329BDf6efD1FE',
  wormholeChainId: 4,
  wormholeEndpoint: '0x68605AD7b15c732a30b1BbC62BE8F2A509D74b4D',
  wormholeConsistency: 1,
} as const;

export const SEPOLIA = {
  chainId: 11155111,
  name: 'sepolia',
  nativeTokenSymbol: 'ETH',
  nativeTokenName: 'Ether',
  nativeTokenDecimals: 18,
  hashflowChainId: 106,
  testTokens: false,
  wormholeChainId: 10002,
  wormholeEndpoint: '0x4a8bc80Ed5a4067f1CCf107057b8270E0cC11A78',
  wormholeConsistency: 1,
  wormholeFastConsistency: 200,
  weth: '0xfFf9976782d46CC05630D1f6eBAb18b2324d6B14',
} as const;

// Wormhole

export const WORMHOLE1 = {
  chainId: 1338,
  name: 'wormhole1',
  nativeTokenSymbol: 'ETH',
  nativeTokenName: 'Ether',
  nativeTokenDecimals: 18,
  hashflowChainId: 20001,
  testTokens: true,
  weth: '0xDDb64fE46a91D46ee29420539FC25FD07c5FEa3E',
  wormholeEndpoint: '0xC89Ce4735882C9F0f0FE26686c53074E09B0D550',
  wormholeChainId: 2,
  wormholeConsistency: 1,
  wormholeFastConsistency: 1,
} as const;

export const WORMHOLE2 = {
  chainId: 1397,
  name: 'wormhole2',
  nativeTokenSymbol: 'BNB',
  nativeTokenName: 'BNB',
  nativeTokenDecimals: 18,
  hashflowChainId: 20002,
  testTokens: true,
  weth: '0xDDb64fE46a91D46ee29420539FC25FD07c5FEa3E',
  wormholeEndpoint: '0xC89Ce4735882C9F0f0FE26686c53074E09B0D550',
  wormholeChainId: 4,
  wormholeConsistency: 1,
  wormholeFastConsistency: 1,
} as const;

export const NETWORK_CONFIG_BY_NAME: Record<NetworkName, NetworkConfig> = {
  ethereum: ETHEREUM,
  arbitrum: ARBITRUM,
  optimism: OPTIMISM,
  avalanche: AVALANCHE,
  polygon: POLYGON,
  bnb: BNB,
  base: BASE,
  sepolia: SEPOLIA,
  'bnb-testnet': BNB_TESTNET,
} as const;

export const HARDHAT_NETWORK_CONFIG_BY_NAME: Record<
  NetworkNameExtended,
  NetworkConfigExtended
> = {
  ...NETWORK_CONFIG_BY_NAME,
  localhost: LOCALHOST,
  wormhole1: WORMHOLE1,
  wormhole2: WORMHOLE2,
} as const;

export function padAddressTo32Bytes(address: string | Buffer): Buffer {
  const strAddress = address.toString();
  let paddedAddress =
    strAddress.indexOf('0x') === -1 ? strAddress : strAddress.slice(2);

  while (paddedAddress.length < 64) {
    paddedAddress = `00${paddedAddress}`;
  }

  return Buffer.from(paddedAddress, 'hex');
}
