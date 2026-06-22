import web3 from './web3';
import CampaignFactory from './build/CampaignFactory.json';

const factoryAddress = process.env.NEXT_PUBLIC_FACTORY_ADDRESS;

if (!factoryAddress) {
  throw new Error('Set NEXT_PUBLIC_FACTORY_ADDRESS before starting the app.');
}

// We always need contract ABI and address to interact with the contract
const instance = new web3.eth.Contract(
  JSON.parse(CampaignFactory.interface),
  factoryAddress
);

export default instance;
