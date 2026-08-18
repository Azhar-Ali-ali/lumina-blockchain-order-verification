import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const OrderVerificationModule = buildModule("OrderVerificationModule", (m) => {
  const orderVerification = m.contract("OrderVerification");

  return { orderVerification };
});

export default OrderVerificationModule;