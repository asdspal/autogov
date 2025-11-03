# Autogov Performance Tests

This directory contains performance tests for the Autogov system, designed to measure various performance metrics including frontend load times, API response times, and transaction processing times.

## Test Suite Overview

### 1. Frontend Load Performance Tests (`load-test.ts`)
- Measures the time it takes for the frontend application to load
- Tests initial page load and asset loading
- Validates that the frontend loads within 3 seconds as specified in NFR-PERF-001

### 2. API Response Time Tests (`api-test.ts`)
- Measures the response time for API calls to the blockchain
- Tests read operations from the Governance contract
- Validates that API calls respond within 500ms as specified in NFR-PERF-002

### 3. Transaction Processing Tests (`transaction-test.ts`)
- Measures the time it takes to process transactions (proposal creation, voting)
- Tests end-to-end transaction flow
- Validates transaction processing within acceptable timeframes

## Prerequisites

- [k6](https://k6.io/) performance testing tool installed
- Running Autogov frontend application
- Deployed contracts with known addresses

## Environment Variables

Set the following environment variables before running tests:

```bash
export GOVERNANCE_ADDR="your_governance_contract_address"
export EXECUTOR_ADDR="your_executor_contract_address"
```

## Running Tests

### Run all performance tests:
```bash
npm run test:performance:all
```

### Run individual test suites:

Frontend load tests:
```bash
npm run test:performance:frontend
```

API response time tests:
```bash
npm run test:performance:api
```

Transaction processing tests:
```bash
npm run test:performance:transaction
```

### Run with custom options:
```bash
# Run with custom duration
k6 run --duration 2m tests/performance/load-test.ts

# Run with custom VU (virtual users) count
k6 run --vus 10 --duration 30s tests/performance/transaction-test.ts

# Run with output to JSON
k6 run --out json=results.json tests/performance/api-test.ts
```

## Expected Output

Each test will output performance metrics including:
- Request duration percentiles (p95, p99)
- Error rates
- Success rates
- Throughput (requests per second)

## Thresholds

Tests are configured with the following performance thresholds:

### Frontend Load Tests
- 95% of requests complete within 3 seconds
- Error rate below 5%

### API Response Tests
- 95% of requests complete within 500ms
- Error rate below 1%

### Transaction Processing Tests
- 95% of requests complete within 10 seconds
- Error rate below 5%

## Configuration

Test configurations can be found in `k6.config.js` and include:
- Stages for load testing (ramp-up, sustain, ramp-down)
- Thresholds for performance metrics
- Environment-specific settings

## Performance Analysis Report

After running tests, analyze the results to identify:
- Performance bottlenecks
- Resource usage patterns
- Scalability limits
- Areas for optimization

The performance analysis will help ensure the system meets the requirements specified in the SRD, particularly NFR-PERF-001 and NFR-PERF-002.