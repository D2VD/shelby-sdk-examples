import "dotenv/config";
import { ShelbyClient } from "@shelby-protocol/sdk/node";
import { Network } from "@aptos-labs/ts-sdk";
import { checkEnv } from "./checkEnv.mjs";

checkEnv(["SHELBY_API_KEY"]);

const client = new ShelbyClient({
  network: Network.SHELBYNET,
  apiKey: process.env.SHELBY_API_KEY,
});

try {
  const blob = await client.download({
    account: "0xbe06a9f5381cd2059263e61dc54d1f66f99e92cd28d01a3c54f43d025546cee2",
    blobName: "sdk-test.txt",
  });

  console.log("✅ Download successful!");
  console.log(new TextDecoder().decode(blob.data));
} catch (err) {
  console.error("❌ Download failed:");
  console.error(err);
}
