// Autogov API Performance Test
// This is a k6 test script for measuring API response times
// To run: k6 run tests/performance/api-test.ts

// Add type definitions for k6 globals
declare const __ENV: { [key: string]: string };

import { check, sleep } from 'k6';
import http from 'k6/http';

export const options = {
  stages: [
    { duration: '1m', target: 100 },  // Ramp up to 100 users
    { duration: '3m', target: 100 },  // Sustain 100 users
    { duration: '1m', target: 0 },    // Ramp down to 0
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests must complete within 500ms
    http_req_failed: ['rate<0.01'],   // Error rate must be less than 1%
  },
};

export default function () {
  // Test governance contract read operations
 const governanceAddr = __ENV.GOVERNANCE_ADDR || 'AU12Set6FEqB5yfiW559Wwz9fY1588qZpNq8j33ugkN3GzEVZ5q9N'; // Example placeholder
  
  // Test getting all proposals
  const proposalsRes = http.get(`http://localhost:3000/api/proposals?contract=${governanceAddr}`);
  
  check(proposalsRes, {
    'get proposals returns 200': (r) => r.status === 200,
    'get proposals response time under 500ms': (r) => r.timings.duration < 500,
    'get proposals returns array': (r) => {
      try {
        const body = JSON.parse(r.body as string || '[]');
        return Array.isArray(body);
      } catch (e) {
        return false;
      }
    },
  });
  
  // Test getting a specific proposal
  const proposalRes = http.get(`http://localhost:3000/api/proposal/1?contract=${governanceAddr}`);
  
  check(proposalRes, {
    'get proposal returns 200': (r) => r.status === 200,
    'get proposal response time under 500ms': (r) => r.timings.duration < 500,
  });
  
  sleep(1);
}