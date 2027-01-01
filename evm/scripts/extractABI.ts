import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const artifacts = [
  'contracts/interfaces/IHashflowFactory.sol/IHashflowFactory',
  'contracts/interfaces/IHashflowRouter.sol/IHashflowRouter',
  'contracts/interfaces/IHashflowPool.sol/IHashflowPool',
  'contracts/interfaces/xchain/IHashflowLayerZeroMessenger.sol/IHashflowLayerZeroMessenger',
  'contracts/interfaces/xchain/IHashflowWormholeMessenger.sol/IHashflowWormholeMessenger',
  'contracts/interfaces/external/IWormhole.sol/IWormhole',
  'contracts/interfaces/external/ILayerZeroEndpoint.sol/ILayerZeroEndpoint',
  'contracts/interfaces/external/ILayerZeroNonceContract.sol/ILayerZeroNonceContract',
  'contracts/interfaces/external/IWETH.sol/IWETH',
  '@openzeppelin/contracts/token/ERC20/IERC20.sol/IERC20',
  '@openzeppelin/contracts/token/ERC20/ERC20.sol/ERC20',
];

fs.mkdirSync(path.join(root, 'abi'), { recursive: true });

for (const artifactPath of artifacts) {
  const { contractName, abi } = JSON.parse(
    fs.readFileSync(
      path.join(root, 'artifacts', `${artifactPath}.json`),
      'utf8',
    ),
  );
  const filePath = `abi/${contractName}.json`;
  fs.writeFileSync(path.join(root, filePath), JSON.stringify(abi, null, 4));
  console.log(`Wrote ${filePath}`);
}
