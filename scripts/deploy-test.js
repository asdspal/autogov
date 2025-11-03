"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const massa_web3_1 = require("@massalabs/massa-web3");
const fs_1 = require("fs");
async function deployHelloWorldContract() {
    try {
        // Get the deployer account (this would normally come from your wallet)
        // For testing purposes, we'll use a dummy account - you'll need to replace this with your actual account
        // In a real scenario, you would load your private key from environment variables or a wallet
        const deployerAccount = await massa_web3_1.Account.generate(); // This is for testing only
        console.log("Deployer address:", deployerAccount.address);
        // Initialize the provider that combines account and public provider - using public testnet provider
        const provider = massa_web3_1.JsonRpcProvider.fromRPCUrl('https://test.massa.net', deployerAccount);
        // Read the contract bytecode (you'll need to compile the contract first)
        // For now, we'll assume the contract is compiled to a file
        const contractCode = (0, fs_1.readFileSync)('./build/HelloWorld.wasm');
        // Prepare constructor arguments
        const constructorArgs = new massa_web3_1.Args();
        constructorArgs.addString("Hello, World!");
        // Deploy the smart contract using the combined provider
        const contract = await massa_web3_1.SmartContract.deploy(provider, contractCode, constructorArgs, {
            fee: 0n,
            maxGas: 4000000n,
            coins: 0n,
            periodToLive: 10
        });
        console.log("Contract deployed successfully!");
        console.log("Contract address:", contract.address);
        return contract;
    }
    catch (error) {
        console.error("Deployment failed:", error);
        throw error;
    }
}
async function interactWithContract(contractAddress, deployerAccount) {
    try {
        // Initialize the provider that combines account and public provider
        const provider = massa_web3_1.JsonRpcProvider.fromRPCUrl('https://test.massa.net', deployerAccount);
        // Create a SmartContract instance for interaction
        const contract = new massa_web3_1.SmartContract(provider, contractAddress);
        // Update the message
        console.log("Updating message...");
        const updateArgs = new massa_web3_1.Args();
        updateArgs.addString("Updated Hello, World!");
        const updateOperation = await contract.call("setMessage", updateArgs, {
            fee: 0n,
            maxGas: 40000n,
            coins: 0n,
            periodToLive: 10
        });
        console.log("Update operation ID:", updateOperation.id);
        // Wait for the update to be processed
        await new Promise(resolve => setTimeout(resolve, 3000)); // Wait 30 seconds
        // Read the message
        console.log("Reading message...");
        const readArgs = new massa_web3_1.Args();
        const result = await contract.read("getMessage", readArgs);
        if (result && result.value) {
            // Convert the return value from bytes to string
            const messageBytes = new Uint8Array(result.value);
            const decoder = new TextDecoder();
            const message = decoder.decode(messageBytes);
            console.log("Current message:", message);
        }
        else {
            console.log("No return value from contract");
        }
    }
    catch (error) {
        console.error("Interaction failed:", error);
        throw error;
    }
}
// Main execution
async function main() {
    console.log("Starting HelloWorld contract deployment process...");
    try {
        // Deploy the contract
        const contract = await deployHelloWorldContract();
        console.log("Deployment completed. Contract address:", contract.address);
        // Get the same account for interaction (in a real scenario, this would be the same account that deployed)
        const account = await massa_web3_1.Account.generate(); // This is for testing only
        // Interact with the deployed contract
        await interactWithContract(contract.address, account);
    }
    catch (error) {
        console.error("Main process failed:", error);
    }
}
// Run the deployment
main().catch(console.error);
//# sourceMappingURL=deploy-test.js.map