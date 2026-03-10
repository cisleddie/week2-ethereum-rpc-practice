require("dotenv").config();
const { ethers } = require("ethers");

const provider = new ethers.JsonRpcProvider(
  `https://mainnet.infura.io/v3/${process.env.INFURA_API_KEY}`
);

async function main() {
  const blockNumber = await provider.getBlockNumber();
  const block = await provider.getBlock(blockNumber);

  console.log("Latest Block:", blockNumber);
  console.log("Transaction Count:", block.transactions.length);
}

main();