# AIC Swap V2 Subgraph Deployment Guide

This repository supports the `aic-mainnet` network and includes:
- Main subgraph: `v2` (pairs, swaps, factory metrics, etc.)
- Token subgraph: `v2-tokens` (token-level hourly/minute data)

## 1. Deploy Graph Node First

Use the official AIC Graph Node guide:

`https://github.com/AICChain-labs/AIC-Graph-Node-docker-compose`

After deployment, verify local endpoints:
- GraphQL: `http://127.0.0.1:8000`
- Admin: `http://127.0.0.1:8020`
- IPFS: `http://127.0.0.1:5001`

---

## 2. Install Dependencies

Run in the repository root:

```bash
yarn install
```

---

## 3. Deploy Main Subgraph (`v2`)

### 3.1 Build

```bash
yarn build --network aic-mainnet --subgraph-type v2
```

### 3.2 Create (first time only)

```bash
npx graph create uniswap-v2-aic-mainnet --node http://127.0.0.1:8020
```

### 3.3 Deploy

```bash
npx graph deploy uniswap-v2-aic-mainnet \
  --ipfs http://127.0.0.1:5001 \
  --node http://127.0.0.1:8020 \
  v2-subgraph.yaml
```

---

## 4. Deploy Token Subgraph (`v2-tokens`)

### 4.1 Build

```bash
yarn build --network aic-mainnet --subgraph-type v2-tokens
```

### 4.2 Create (first time only)

```bash
npx graph create v2-tokens-aic-mainnet --node http://127.0.0.1:8020
```

### 4.3 Deploy

```bash
npx graph deploy v2-tokens-aic-mainnet \
  --ipfs http://127.0.0.1:5001 \
  --node http://127.0.0.1:8020 \
  v2-tokens-subgraph.yaml
```

---

## 5. Query Endpoints

Deployed public endpoints:

- Main subgraph: `https://subgraph.aicchain.io/subgraphs/name/uniswap-v2-aic-mainnet`
- Token subgraph: `https://subgraph.aicchain.io/subgraphs/name/v2-tokens-aic-mainnet`

Local (server-side) endpoints:

- Main subgraph: `http://127.0.0.1:8000/subgraphs/name/uniswap-v2-aic-mainnet`
- Token subgraph: `http://127.0.0.1:8000/subgraphs/name/v2-tokens-aic-mainnet`

---

## 6. Quick Tests

### 6.1 Main Subgraph Health Check

```bash
curl -s -X POST http://127.0.0.1:8000/subgraphs/name/uniswap-v2-aic-mainnet \
  -H "Content-Type: application/json" \
  --data '{"query":"{ _meta { hasIndexingErrors block { number } } }"}'
```

### 6.2 Token Minute Data Check

```bash
curl -s -X POST http://127.0.0.1:8000/subgraphs/name/v2-tokens-aic-mainnet \
  -H "Content-Type: application/json" \
  --data '{"query":"{ tokenMinuteDatas(first:10, orderBy: periodStartUnix, orderDirection: desc) { periodStartUnix close volume volumeUSD } }"}'
```

---

## 7. Notes

- `npx graph create` is required only once per subgraph name.
- For subsequent updates, run `npx graph deploy`.
- If Graph Node fails with a Postgres locale error, ensure DB collation/ctype is set to `C`.

