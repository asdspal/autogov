"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.testEnv = exports.TestEnvironment = void 0;
const massa_web3_1 = require("@massalabs/massa-web3");
// Test environment setup for integration tests
class TestEnvironment {
    provider;
    accounts = [];
    constructor() {
        // Initialize Massa provider for testnet/local
        // Note: The actual provider initialization will depend on the Massa web3 library
        this.provider = null; // This will be initialized in setup
    }
    async setup() {
        // Create test accounts
        for (let i = 0; i < 5; i++) {
            const account = massa_web3_1.PrivateKey.generate();
            this.accounts.push(account);
            // Fund accounts with test MAS (this would need to be adapted for actual testnet/localnet)
            // In a real test environment, you'd need to fund these accounts
        }
    }
    getProvider() {
        return this.provider;
    }
    getAccounts() {
        return this.accounts;
    }
    getAccount(index) {
        if (index >= this.accounts.length) {
            throw new Error(`Account index ${index} out of bounds, only ${this.accounts.length} accounts available`);
        }
        return this.accounts[index];
    }
    async deployContract(byteCode, constructorArgs) {
        // This would be the actual deployment logic using Massa SDK
        // For now, returning a mock contract
        return {};
    }
    async cleanup() {
        // Cleanup logic if needed
    }
}
exports.TestEnvironment = TestEnvironment;
// Global test environment instance
exports.testEnv = new TestEnvironment();
//# sourceMappingURL=setup.js.map