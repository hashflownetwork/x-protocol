import hardhatEthers from '@nomicfoundation/hardhat-ethers';
import hardhatEthersChaiMatchers from '@nomicfoundation/hardhat-ethers-chai-matchers';
import hardhatMocha from '@nomicfoundation/hardhat-mocha';
import hardhatTypechain from '@nomicfoundation/hardhat-typechain';
import hardhatVerify from '@nomicfoundation/hardhat-verify';
import dotenv from 'dotenv';
import { defineConfig } from 'hardhat/config';
import type { NetworkUserConfig } from 'hardhat/types/config';

import type { NetworkNameExtended } from './src/utils';
import {
  HARDHAT_NETWORK_CONFIG_BY_NAME,
  NETWORK_NAMES_EXTENDED,
} from './src/utils';
import { buildTasks } from './tasks/build';
import { coreTasks } from './tasks/core';
import { deployTasks } from './tasks/deploy';
import { wormholeSetupTasks } from './tasks/integration-tests/wormhole-setup';
import { wormholeTradeTasks } from './tasks/integration-tests/wormhole-trade';
import { operationsTasks } from './tasks/operations';

dotenv.config({ quiet: true });

const providedAccounts = process.env.PRIVATE_KEY
  ? [process.env.PRIVATE_KEY]
  : [];

const networks: Partial<
  Record<Exclude<NetworkNameExtended, 'localhost'>, NetworkUserConfig>
> = NETWORK_NAMES_EXTENDED.filter((networkName: NetworkNameExtended) => {
  const rpcURL =
    process.env[`${networkName.replace('-', '_').toUpperCase()}_RPC_URL`];

  return !!rpcURL && networkName !== 'localhost';
})
  .map((networkName: NetworkNameExtended) => {
    const rpcURL =
      process.env[`${networkName.replace('-', '_').toUpperCase()}_RPC_URL`];

    if (!rpcURL) {
      throw new Error(`Could not find RPC URL for network ${networkName}`);
    }

    const networkConfig = HARDHAT_NETWORK_CONFIG_BY_NAME[networkName];

    return {
      [networkName]: {
        type: 'http' as const,
        chainId: networkConfig.chainId,
        url: rpcURL,
        accounts: providedAccounts,
      },
    };
  })
  .reduce((acc, el) => ({ ...acc, ...el }), {});

// These networks are used to test Wormhole x-calls locally.
// They are run in two different Ganache EVM processes

networks['wormhole1'] = {
  type: 'http',
  chainId: 1,
  url: 'http://localhost:8545',
  accounts: [
    '0x4f3edf983ac636a65a842ce7c78d9aa706d3b113bce9c46f30d7d21715b23b1d', // Main address
    '0x6cbed15c793ce57650b9877cf6fa156fbef513c4e6134f022a85b1ffdd59b2a1', // Signer
    '0x6370fd033278c143179d81c5526140625662b8daa446c22ee2d73db3707e620c', // Trader
  ],
};

networks['wormhole2'] = {
  type: 'http',
  chainId: 1397,
  url: 'http://localhost:8546',
  accounts: [
    '0x4f3edf983ac636a65a842ce7c78d9aa706d3b113bce9c46f30d7d21715b23b1d', // Main address
    '0x6cbed15c793ce57650b9877cf6fa156fbef513c4e6134f022a85b1ffdd59b2a1', // Signer
    '0x6370fd033278c143179d81c5526140625662b8daa446c22ee2d73db3707e620c', // Trader
  ],
};

const simulatedNetwork = {
  type: 'edr-simulated' as const,
  chainId: Number(process.env.HARDHAT_CHAIN_ID ?? 31337),
};

const compiler = {
  version: '0.8.18',
  settings: {
    optimizer: {
      enabled: true,
      runs: 200,
    },
  },
};

export default defineConfig({
  plugins: [
    hardhatEthers,
    hardhatEthersChaiMatchers,
    hardhatMocha,
    hardhatTypechain,
    hardhatVerify,
  ],
  tasks: [
    ...buildTasks,
    ...coreTasks,
    ...deployTasks,
    ...operationsTasks,
    ...wormholeSetupTasks,
    ...wormholeTradeTasks,
  ],
  networks: {
    ...(networks as Record<string, NetworkUserConfig>),
    // `default` is used by tasks and tests, `node` by `hardhat node`.
    default: simulatedNetwork,
    hardhat: simulatedNetwork,
    node: simulatedNetwork,
  },
  solidity: {
    // Deployments use the default profile and `verify` uses production, so
    // the two must compile identically.
    profiles: {
      default: compiler,
      production: compiler,
    },
    // Dependencies whose ABIs we publish.
    npmFilesToBuild: [
      '@openzeppelin/contracts/token/ERC20/ERC20.sol',
      '@openzeppelin/contracts/token/ERC20/IERC20.sol',
    ],
  },
  verify: {
    etherscan: {
      apiKey: process.env.ETHERSCAN_API_KEY ?? '',
    },
    blockscout: { enabled: false },
    sourcify: { enabled: false },
  },
  typechain: {
    outDir: 'types',
  },
});
