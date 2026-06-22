import Web3 from "web3";

let web3;

const fallbackProviderUrl =
    process.env.NEXT_PUBLIC_INFURA_URL ||
    (process.env.NEXT_PUBLIC_INFURA_PROJECT_ID
        ? `https://sepolia.infura.io/v3/${process.env.NEXT_PUBLIC_INFURA_PROJECT_ID}`
        : "http://127.0.0.1:8545");

if (typeof window !== "undefined" && typeof window.ethereum !== "undefined") {
    // We are in the browser and metamask is running.
    window.ethereum.request({ method: "eth_requestAccounts" });
    web3 = new Web3(window.ethereum);
} else {
    // We are on the server *OR* the user is not running metamask
    const provider = new Web3.providers.HttpProvider(fallbackProviderUrl);
    web3 = new Web3(provider);
}

export default web3;
