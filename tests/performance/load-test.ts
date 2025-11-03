// Autogov Frontend Load Performance Test
// This is a k6 test script for measuring frontend load performance
// To run: k6 run tests/performance/load-test.ts

// Add type definitions for k6 globals
declare const __ENV: { [key: string]: string };

import { check, sleep } from 'k6';
import http from 'k6/http';

export const options = {
  stages: [
    { duration: '1m', target: 50 },  // Ramp up to 50 users
    { duration: '3m', target: 50 },  // Sustain 50 users
    { duration: '1m', target: 0 },   // Ramp down to 0
  ],
  thresholds: {
    http_req_duration: ['p(95)<3000'], // 95% of requests must complete within 3s
    http_req_failed: ['rate<0.05'],    // Error rate must be less than 5%
  },
};

export default function () {
  const res = http.get('http://localhost:3000'); // Assuming frontend runs on port 3000
  
  check(res, {
    'frontend loads successfully': (r) => r.status === 200,
    'frontend load time under 3s': (r) => r.timings.duration < 3000,
    'contains expected content': (r) => (r.body as string).includes('Autogov'),
  });
  
  // Simulate loading of additional assets
  const assets = [
    'http://localhost:3000/src/App.css',
    'http://localhost:3000/src/main.tsx',
    'http://localhost:3000/src/components/Header.tsx',
    'http://localhost:3000/src/components/ProposalCard.tsx',
  ];
  
  assets.forEach(asset => {
    const assetRes = http.get(asset);
    check(assetRes, {
      [`asset ${asset} loads successfully`]: (r) => r.status === 200,
    });
  });

  sleep(1);
}