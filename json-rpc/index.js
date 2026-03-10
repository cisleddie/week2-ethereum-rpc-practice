require("dotenv").config();

const url = `https://mainnet.infura.io/v3/${process.env.INFURA_API_KEY}`;

async function main() {

  // 최신 블록 번호
  const blockRes = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      method: "eth_blockNumber",
      params: [],
      id: 1
    })
  });

  const blockData = await blockRes.json();
  const blockNumber = blockData.result;

  // 해당 블록 transaction count
  const txRes = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      method: "eth_getBlockTransactionCountByNumber",
      params: [blockNumber],
      id: 2
    })
  });

  const txData = await txRes.json();

  console.log("Latest Block:", parseInt(blockNumber,16));
  console.log("Transaction Count:", parseInt(txData.result,16));
}

main();