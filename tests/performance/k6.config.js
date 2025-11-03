// K6 Configuration for Autogov Performance Tests
module.exports = {
  // Global test configuration
  global: {
    // Default thresholds for all tests
    thresholds: {
      http_req_duration: ['p(95)<1000'], // 95% of requests should complete within 1 second
      http_req_failed: ['rate<0.01'],    // Error rate should be less than 1%
      checks: ['rate>0.95'],             // Success rate should be above 95%
    },
  },
  
  // Frontend load test configuration
  frontend: {
    stages: [
      { duration: '1m', target: 50 },  // Ramp up to 50 users
      { duration: '3m', target: 50 },  // Sustain 50 users
      { duration: '1m', target: 0 },   // Ramp down to 0
    ],
    thresholds: {
      http_req_duration: ['p(95)<3000'], // 95% of requests must complete within 3s
      http_req_failed: ['rate<0.05'],    // Error rate must be less than 5%
    },
  },
  
  // API response time test configuration
  api: {
    stages: [
      { duration: '1m', target: 100 },  // Ramp up to 100 users
      { duration: '3m', target: 100 },  // Sustain 100 users
      { duration: '1m', target: 0 },    // Ramp down to 0
    ],
    thresholds: {
      http_req_duration: ['p(95)<500'], // 95% of requests must complete within 500ms
      http_req_failed: ['rate<0.01'],   // Error rate must be less than 1%
    },
  },
  
  // Transaction processing test configuration
  transaction: {
    stages: [
      { duration: '30s', target: 10 },   // Ramp up to 10 users
      { duration: '2m', target: 10 },    // Sustain 10 users
      { duration: '30s', target: 0 },    // Ramp down to 0
    ],
    thresholds: {
      http_req_duration: ['p(95)<10000'], // 95% of requests must complete within 10s
      http_req_failed: ['rate<0.05'],     // Error rate must be less than 5%
    },
  },
  
  // Environment-specific configurations
  environments: {
    local: {
      baseUrl: 'http://localhost:3000',
      governanceAddr: 'YOUR_GOVERNANCE_CONTRACT_ADDRESS',
      executorAddr: 'YOUR_EXECUTOR_CONTRACT_ADDRESS',
    },
    testnet: {
      baseUrl: 'https://testnet.autogov.example.com',
      governanceAddr: process.env.TESTNET_GOVERNANCE_ADDR || '',
      executorAddr: process.env.TESTNET_EXECUTOR_ADDR || '',
    },
    mainnet: {
      baseUrl: 'https://autogov.example.com',
      governanceAddr: process.env.MAINNET_GOVERNANCE_ADDR || '',
      executorAddr: process.env.MAINNET_EXECUTOR_ADDR || '',
    }
  }
};