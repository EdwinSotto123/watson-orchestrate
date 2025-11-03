import { ethers } from "hardhat";
import * as fs from "fs";
import * as path from "path";

async function main() {
  console.log("🚀 Iniciando deploy de contratos AgriPool...\n");

  const [deployer] = await ethers.getSigners();
  console.log("📝 Deploying con la cuenta:", deployer.address);
  console.log("💰 Balance:", ethers.formatEther(await ethers.provider.getBalance(deployer.address)), "ETH\n");

  // Direcciones de configuración
  const USDC_ADDRESS = process.env.USDC_TOKEN_ADDRESS || "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174"; // USDC en Polygon
  const TREASURY_ADDRESS = process.env.TREASURY_ADDRESS || deployer.address;
  const ENTRY_POINT_ADDRESS = process.env.ENTRY_POINT_ADDRESS || "0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789"; // ERC-4337 EntryPoint

  // 1. Deploy DAO Contract
  console.log("1️⃣ Deploying AgriPoolDAO...");
  const AgriPoolDAO = await ethers.getContractFactory("AgriPoolDAO");
  const dao = await AgriPoolDAO.deploy();
  await dao.waitForDeployment();
  const daoAddress = await dao.getAddress();
  console.log("✅ AgriPoolDAO deployed to:", daoAddress, "\n");

  // 2. Deploy GroupPurchaseFactory
  console.log("2️⃣ Deploying GroupPurchaseFactory...");
  const GroupPurchaseFactory = await ethers.getContractFactory("GroupPurchaseFactory");
  const factory = await GroupPurchaseFactory.deploy(
    USDC_ADDRESS,
    daoAddress,
    TREASURY_ADDRESS
  );
  await factory.waitForDeployment();
  const factoryAddress = await factory.getAddress();
  console.log("✅ GroupPurchaseFactory deployed to:", factoryAddress, "\n");

  // 3. Deploy Paymaster
  console.log("3️⃣ Deploying Paymaster...");
  const Paymaster = await ethers.getContractFactory("Paymaster");
  const paymaster = await Paymaster.deploy(ENTRY_POINT_ADDRESS);
  await paymaster.waitForDeployment();
  const paymasterAddress = await paymaster.getAddress();
  console.log("✅ Paymaster deployed to:", paymasterAddress, "\n");

  // 4. Deploy PaymentGateway
  console.log("4️⃣ Deploying PaymentGateway...");
  const PaymentGateway = await ethers.getContractFactory("PaymentGateway");
  const paymentGateway = await PaymentGateway.deploy(USDC_ADDRESS);
  await paymentGateway.waitForDeployment();
  const paymentGatewayAddress = await paymentGateway.getAddress();
  console.log("✅ PaymentGateway deployed to:", paymentGatewayAddress, "\n");

  // 5. Configurar permisos y whitelist
  console.log("5️⃣ Configurando permisos...");
  
  // Whitelist del factory en el paymaster
  await paymaster.whitelistTarget(factoryAddress);
  console.log("✅ Factory whitelisted en Paymaster");

  // Agregar deployer como operador del PaymentGateway
  await paymentGateway.addOperator(deployer.address);
  console.log("✅ Deployer agregado como operador del PaymentGateway\n");

  // 6. Depositar ETH inicial en Paymaster
  console.log("6️⃣ Depositando ETH en Paymaster...");
  const depositAmount = ethers.parseEther("1.0"); // 1 ETH
  await paymaster.deposit({ value: depositAmount });
  console.log("✅ Depositados 1 ETH en Paymaster\n");

  // Guardar direcciones en archivo
  const deploymentInfo = {
    network: (await ethers.provider.getNetwork()).name,
    chainId: (await ethers.provider.getNetwork()).chainId.toString(),
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    contracts: {
      AgriPoolDAO: daoAddress,
      GroupPurchaseFactory: factoryAddress,
      Paymaster: paymasterAddress,
      PaymentGateway: paymentGatewayAddress,
      USDC: USDC_ADDRESS,
      EntryPoint: ENTRY_POINT_ADDRESS,
      Treasury: TREASURY_ADDRESS,
    },
    gasUsed: {
      // Se puede calcular sumando el gas de cada transacción
    },
  };

  const deploymentsDir = path.join(__dirname, "../deployments");
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir, { recursive: true });
  }

  const filename = `deployment-${Date.now()}.json`;
  fs.writeFileSync(
    path.join(deploymentsDir, filename),
    JSON.stringify(deploymentInfo, null, 2)
  );

  console.log("📄 Información de deployment guardada en:", filename, "\n");

  // Mostrar resumen
  console.log("=" .repeat(60));
  console.log("🎉 DEPLOYMENT COMPLETADO");
  console.log("=" .repeat(60));
  console.log("\n📋 Direcciones de Contratos:\n");
  console.log("AgriPoolDAO:           ", daoAddress);
  console.log("GroupPurchaseFactory:  ", factoryAddress);
  console.log("Paymaster:             ", paymasterAddress);
  console.log("PaymentGateway:        ", paymentGatewayAddress);
  console.log("\n🔗 Configuración:\n");
  console.log("USDC Token:            ", USDC_ADDRESS);
  console.log("EntryPoint:            ", ENTRY_POINT_ADDRESS);
  console.log("Treasury:              ", TREASURY_ADDRESS);
  console.log("\n💡 Próximos pasos:\n");
  console.log("1. Verificar contratos en PolygonScan");
  console.log("2. Actualizar .env con las direcciones");
  console.log("3. Configurar backend API");
  console.log("4. Depositar USDC en PaymentGateway");
  console.log("5. Configurar integraciones de pago (Yape, Plin, Culqi)");
  console.log("\n" + "=".repeat(60) + "\n");

  // Comandos de verificación
  console.log("📝 Comandos para verificar contratos:\n");
  console.log(`npx hardhat verify --network polygon ${daoAddress}`);
  console.log(`npx hardhat verify --network polygon ${factoryAddress} ${USDC_ADDRESS} ${daoAddress} ${TREASURY_ADDRESS}`);
  console.log(`npx hardhat verify --network polygon ${paymasterAddress} ${ENTRY_POINT_ADDRESS}`);
  console.log(`npx hardhat verify --network polygon ${paymentGatewayAddress} ${USDC_ADDRESS}`);
  console.log("\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error durante el deployment:", error);
    process.exit(1);
  });
