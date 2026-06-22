const HDWalletProvider = require('@truffle/hdwallet-provider');
const { Web3 } = require('web3');
const { abi, evm } = require('./compile');

const mnemonic = process.env.MNEMONIC;
const infuraUrl =
    process.env.INFURA_URL ||
    (process.env.INFURA_PROJECT_ID
        ? `https://sepolia.infura.io/v3/${process.env.INFURA_PROJECT_ID}`
        : undefined);

if (!mnemonic || !infuraUrl) {
    throw new Error('Set MNEMONIC and INFURA_URL or INFURA_PROJECT_ID before deploying.');
}

const provider = new HDWalletProvider(mnemonic, infuraUrl);
const web3 = new Web3(provider);

const deploy = async () => {
    const accounts = await web3.eth.getAccounts();

    console.log('Attempting to deploy from account', accounts[0]);

    const result = await new web3.eth.Contract(abi)
        .deploy({ data: evm.bytecode.object, arguments: ['Hi network!'] })
        .send({ gas: '1000000', from: accounts[0] });

    console.log('Contract deployed to', result.options.address);
    provider.engine.stop();
};
deploy();
