// Autogov Transaction Performance Test
// This is a k6 test script for measuring transaction processing performance
// To run: k6 run tests/performance/transaction-test.ts

// Add type definitions for k6 globals
declare const __ENV: { [key: string]: string };

import { check, sleep } from 'k6';
import http from 'k6/http';

export const options = {
  stages: [
    { duration: '30s', target: 10 },   // Ramp up to 10 users
    { duration: '2m', target: 10 },    // Sustain 10 users
    { duration: '30s', target: 0 },    // Ramp down to 0
  ],
  thresholds: {
    http_req_duration: ['p(95)<10000'], // 95% of requests must complete within 10s
    http_req_failed: ['rate<0.05'],     // Error rate must be less than 5%
  },
};

export default function () {
  // Test transaction processing - simulating proposal creation and voting
 const executorAddr = __ENV.EXECUTOR_ADDR || 'AU12Set6FEqB5yfiW559Wwz9fY1588qZpNq8j33ugkN3GzEVZ5q9N'; // Example placeholder
 const governanceAddr = __ENV.GOVERNANCE_ADDR || 'AU12Set6FEqB5yfiW559Wwz9fY1588qZpNq8j33ugkN3GzEVZ5q9N'; // Example placeholder
  
  // Simulate creating a proposal transaction
  const proposalData = {
    target: 'SOME_CONTRACT_ADDR',
    callData: 'SOME_CALL_DATA',
    value: 0,
    description: 'Test proposal for performance testing',
  };
  
  const createProposalRes = http.post(`http://localhost:3000/api/proposal/create?contract=${governanceAddr}`, JSON.stringify(proposalData), {
    headers: { 'Content-Type': 'application/json' },
  });
  
  check(createProposalRes, {
    'create proposal returns 200': (r) => r.status === 200,
    'create proposal completes under 10s': (r) => r.timings.duration < 10000,
  });
  
  // Simulate voting on a proposal
  const voteData = {
    proposalId: 1,
    support: true,
  };
  
  const voteRes = http.post(`http://localhost:3000/api/vote?contract=${governanceAddr}`, JSON.stringify(voteData), {
    headers: { 'Content-Type': 'application/json' },
  });
  
  check(voteRes, {
    'vote returns 200': (r) => r.status === 200,
    'vote completes under 10s': (r) => r.timings.duration < 10000,
  });
  
  sleep(2);
}