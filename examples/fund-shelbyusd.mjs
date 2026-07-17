import "dotenv/config";

import { ShelbyClient } from "@shelby-protocol/sdk/node";
import { Account, Ed25519PrivateKey, Network } from "@aptos-labs/ts-sdk";
import { checkEnv } from "./checkEnv.mjs";

checkEnv(["PRIVATE_KEY", "SHELBY_API_KEY"]);

const privateKey = new Ed25519PrivateKey(
  process.env.PRIVATE_KEY.replace("ed25519-priv-", "")
);

const signer = Account.fromPrivateKey({
  privateKey,
});

const client = new ShelbyClient({
  network: Network.SHELBYNET,
  apiKey: process.env.SHELBY_API_KEY,
});

try {
  const hash = await client.fundAccountWithShelbyUSD({
    address: signer.accountAddress,
    amount: 100000000,
  });

  console.log("✅ ShelbyUSD funded!");
  console.log("Transaction:", hash);
} catch (err) {
  console.error("❌ Funding failed:");
  console.error(err);
}
