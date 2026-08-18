import { network } from "hardhat";

const { viem } = await network.connect();

const orderVerification = await viem.getContractAt(
  "OrderVerification",
  "0x5FbDB2315678afecb367f032d93F642f64180aa3"
);

console.log("\n═══════════════════════════════════════════════════════");
console.log("     LUMINA — Blockchain Order Verification System");
console.log("═══════════════════════════════════════════════════════\n");

console.log("📝 Recording order status...");
const tx = await orderVerification.write.recordOrderStatus([
  "ORDER-1001",
  "CREATED",
]);
console.log("✓ Transaction successful");
console.log("📄 Transaction hash: " + tx);

console.log("\n⏳ Recording additional statuses...\n");

const statuses = ["READY_FOR_PICKUP", "OUT_FOR_DELIVERY", "DELIVERED"];
for (const status of statuses) {
  const txHash = await orderVerification.write.recordOrderStatus([
    "ORDER-1001",
    status,
  ]);
  console.log(`✓ Status recorded: ${status}`);
  console.log(`  Transaction: ${txHash}\n`);
}

console.log("📊 Retrieving order history...\n");

const history = await orderVerification.read.getOrderHistory([
  "ORDER-1001",
]);

console.log("═══════════════════════════════════════════════════════");
console.log("                    ORDER VERIFICATION");
console.log("═══════════════════════════════════════════════════════\n");
console.log("Order ID: ORDER-1001\n");
console.log("Status Timeline:");
console.log("─────────────────────────────────────────────────────\n");

history.forEach((event: any, index: number) => {
  const date = new Date(Number(event.timestamp) * 1000);
  const timeStr = date.toLocaleTimeString();
  console.log(`  ${index + 1}. ✓ ${event.status}`);
  console.log(`     Timestamp: ${timeStr} (Block: ${event.timestamp})\n`);
});

console.log("═══════════════════════════════════════════════════════");
console.log("                    VERIFICATION COMPLETE");
console.log("═══════════════════════════════════════════════════════\n");