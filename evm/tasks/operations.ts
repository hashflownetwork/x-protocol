import type { NewTaskDefinition } from 'hardhat/types/tasks';
import { task } from 'hardhat/config';
import {
  getDeployedContractMetadata,
  getNetworkConfigFromHardhatRuntimeEnvironment,
} from './utils';
import { requireOptions } from './utils';

export const operationsTasks: NewTaskDefinition[] = [];

operationsTasks.push(
  task(
    'factory:update-pool-creator-authorization',
    'Updates Pool Creator Authorization',
  )
    .addOption({
      name: 'poolCreator',
      description: 'The address of the Pool creator',
      defaultValue: '',
    })
    .addFlag({ name: 'revoke', description: 'Whether to revoke authorization' })
    .setInlineAction(async (taskArgs, hre) => {
      requireOptions(taskArgs, ['poolCreator']);
      const { ethers } = await hre.network.getOrCreate();

      const networkConfig = getNetworkConfigFromHardhatRuntimeEnvironment(hre);

      const factoryContractMetadata = getDeployedContractMetadata(
        'IHashflowFactory',
        networkConfig.name,
      );

      if (!factoryContractMetadata) {
        throw new Error(
          `Could not find Factory deployment metadata for ${networkConfig.name}`,
        );
      }

      const hashflowFactoryContract = await ethers.getContractAt(
        'IHashflowFactory',
        factoryContractMetadata.address,
      );

      const { poolCreator } = taskArgs;
      const authorizationStatus = !taskArgs.revoke;

      const tx = await hashflowFactoryContract.updatePoolCreatorAuthorization(
        poolCreator,
        authorizationStatus,
      );
      await tx.wait();

      console.log(
        `Updated authorization for ${poolCreator} to ${authorizationStatus}`,
      );
    })
    .build(),
);
