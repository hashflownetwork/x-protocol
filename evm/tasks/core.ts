import type { NewTaskDefinition } from 'hardhat/types/tasks';
import { parseEther } from 'ethers';
import { task } from 'hardhat/config';
import { requireOptions } from './utils';

export const coreTasks: NewTaskDefinition[] = [];

coreTasks.push(
  task('core:transfer-eth', 'Tranfers ETH to an account')
    .addOption({
      name: 'account',
      description: 'Account to send ETH to',
      defaultValue: '',
    })
    .addOption({
      name: 'amount',
      description: 'Amount of ETH to send',
      defaultValue: '0',
    })
    .setInlineAction(async (taskArgs, hre) => {
      requireOptions(taskArgs, ['account']);
      const { ethers } = await hre.network.getOrCreate();

      const allSigners = await ethers.getSigners();
      const mainSigner = allSigners[0];

      const tx = {
        to: taskArgs.account,
        value: parseEther(taskArgs.amount),
      };

      await (await mainSigner.sendTransaction(tx)).wait();
    })
    .build(),
);

coreTasks.push(
  task('core:fast-forward-nonce')
    .addOption({
      name: 'targetNonce',
      description: 'The nonce to fast-forward to',
      defaultValue: '',
    })
    .setInlineAction(async (taskArgs, hre) => {
      requireOptions(taskArgs, ['targetNonce']);
      const { ethers } = await hre.network.getOrCreate();

      const targetNonce = Number(taskArgs.targetNonce);

      if (Number.isNaN(targetNonce) || !Number.isInteger(targetNonce)) {
        throw new Error(`Invalid target nonce ${taskArgs.targetNonce}`);
      }

      const allSigners = await ethers.getSigners();
      const mainSigner = allSigners[0];
      const mainSignerAddress = await mainSigner.getAddress();

      let signerNonce = await mainSigner.getNonce();

      while (signerNonce < targetNonce) {
        console.log(`Signer nonce is at ${signerNonce}. Bumping.`);
        await hre.tasks
          .getTask('core:transfer-eth')
          .run({ account: mainSignerAddress });
        signerNonce = await mainSigner.getNonce();
      }
    })
    .build(),
);
