# ConsentMesh, scaled-up version (first cut)

A separate stack that shows how the single-server demo would grow. **It has not been run yet** (Docker's engine needs a PC restart first), so treat it as a starting point, not a result.

```
browser -> cdn (nginx cache, :8080) -> lb (nginx, round robin) -> api1 | api2 | api3 -> Postgres
                                                                        \-> Kafka topic erasure-requests -> worker -> Postgres
```

| Part | What it is here | Honest label |
|---|---|---|
| 3 API servers | The same rules as the demo: no consent means blocked, every change in a hash-chained log | New code, not the submitted build |
| Load balancer | nginx, round robin, skips a dead server | Real |
| CDN | nginx cache serving the React dashboard build | A local stand-in, not a real CDN |
| Kafka | One broker (KRaft). Erasure requests are queued; a worker erases in one transaction; the API answers 202 | Real Kafka, one node |
| Postgres | One instance holding the shop data, consent log and erasure requests | One node, no replicas |
| Data | 50,000 synthetic customers, about 106,000 orders (`data/generate_dataset.py`) | Synthetic, seeded, no real people |

Not here yet: the lineage map, certificates, breach rules, locked store and DPDP readiness tab (they live in the single-server build), per-server health checks beyond nginx's, backups.

## Run it

1. Restart the PC once, then open Docker Desktop and wait for "Engine running".
2. `cd scaled`
3. `python data/generate_dataset.py --customers 50000 --out data/out` (2 seconds)
4. `docker compose up --build -d`
5. `bash scripts/load_data.sh`
6. Check: `curl -i localhost:8080/health` several times. The `X-Served-By` header should change between api1, api2 and api3.
7. Try: `curl -X POST localhost:8080/api/marketing/send/cust_0000001` gives 403. Grant consent with `curl -X POST localhost:8080/api/consent/cust_0000001 -H 'content-type: application/json' -d '{"purpose":"marketing_sms","action":"grant"}'`, then send again.
8. Erase: `curl -X POST localhost:8080/api/erasure/cust_0000003` returns 202 and a request id; `curl localhost:8080/api/erasure/status/<id>` shows `done` a moment later.
9. Kill a server: `docker compose stop api2`, then repeat step 6. The other two keep answering.
10. `curl localhost:8080/api/ledger/verify` checks the log chain.

## Synthetic data

`data/generate_dataset.py` writes six CSV files. Names come from short lists, emails end in `@example.com`, phone numbers start `+91 5` (not valid mobile numbers), about 8% of customers are under 18 and 15% inactive for over a year, so the minors and retention rules have something to find. Same seed gives the same data.
