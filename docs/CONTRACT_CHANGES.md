# Contract changes

`governance/gov/contracts.py` is owned by P1 (Antigravity) and frozen. To change it, P2 (Claude) adds
a numbered entry here; P1 applies it to `contracts.py` at the next checkpoint. Nobody edits
`contracts.py` in the middle of a phase.

## Applied by the initial seed commit

1. **Added purpose `security_logging`.** The blueprint list had six purposes, but `logs/access.log`
   (user ID and staff ID, kept as traffic data) did not fit any of them honestly. It is not in
   `USER_TOGGLEABLE`.
2. **Added `CONSENT_STATES` and `NOT_COVERED`.** `NOT_COVERED` is the fixed list printed in every
   erasure certificate and on the dashboard.

## Extensions P1 should know about (no change to existing names)

- `Incident` objects built by `breach_rules.build_incident` also carry `table` and `fields`
  (extra keys; existing keys are unchanged).
- `lineage.scan` returns `possible_matches` and `possible_total` next to `findings`.
- `erasure.apply_db` and `erasure.rewrite_file` take the data map as an argument:
  `apply_db(conn, actions, datamap, cert_id)` and `rewrite_file(src, dst, actions, ids, datamap)`.
  Pass only the actions for that one file to `rewrite_file`.
- `certificate.build(result, datamap, ids)` takes a result dict (see its docstring) and refuses to
  build if the body would contain the person's identifiers.

## API changes from the QA round (see RCA.md)

- `POST /gov/api/clock` and `POST /gov/api/retention/run` now need `"verified_by": "demo_pin"`.
- `POST /gov/api/retention/run` needs `user_id`, or `"all": true`; otherwise `400 scope_required` with the number of notices and erasures due.
- `POST /gov/api/consent/<uid>`: `actor` and `guardian_verified` in the body are ignored. A minor's guardian is recorded only when `"guardian_pin": "demo_guardian_pin"` is sent.
- `POST /gov/api/erasure/<uid>`: `actor` in the body is ignored; `trigger` must be `on_demand` (`400` otherwise); a person already erased gets `409 already_erased` with the existing `cert_id`; a failed run returns `500 {"error": "erasure_failed", "rolled_back": true}`.
- Query `limit` must be 1 to 10000 (`400` otherwise); request bodies are capped at 64 KB (`400`).
- Responses for consent, ledger, lineage, incidents and the alerts summary now carry `guidance`.
- `GET .../alerts?user=` returns `en`, `hi` and `kn` together, plus `lang` and `text` for the requested one.
- Regulator draft has `report_window_hours` and `countdown`; its "measures taken" text no longer claims alerts in three languages are stored or that the actor is flagged.
- Ledger `incident.alerts_drafted` details: `stored_langs` and `render_on_request_langs` replace `langs`.
- Retention: erasure waits until a notice was sent at least 48 hours earlier; a notice sent late moves the promised erase date out. `due_erasures` in the queue follows the same rule. `retention/run` also returns `failed`.
- `ledger.verify` also compares the `ts`, `sim_ts`, `type`, `subject_ref` and `actor` columns with the hashed payload.

## Alternative B endpoints (added by P1, ready for P3 dashboard integration)

- `GET /gov/api/certificates/<cert_id>/verify`: verifies Ed25519 signature, checks ledger integrity, and confirms `ledger_head_hash` exists in `ledger` (`{cert_id, valid, fingerprint, ledger_head_hash, ledger_anchored, ledger_ok, guidance}`).
- `GET /gov/api/minors`: counts users under 18 at `sim_now` and checks `marketing_list` overlap + guardian/consent state without returning raw PII (`{total_minors, in_marketing_list, unverified_in_marketing_list, minors, guidance}`).
- `GET /gov/api/at-rest-scan`: scans `data/exports/orders_export_2026-11.json` read-only and returns remaining vs blanked shipping PII counts (`{location, exists, total_rows, rows_with_pii, rows_without_pii, pii_fields, guidance}`).

## Open requests

None.

## Demo-flow alignment (added after the Phase 1 user-flow review)

- `POST /gov/api/otp/request {user_id}`: demo one-time code (6 digits, 5 minutes, single use, 5 wrong tries). The code is returned in the response because no SMS is sent. `POST /gov/api/erasure/<uid>` now accepts `otp` as an alternative to `verified_by: demo_pin` (the PIN still works for scripts).
- Erasure response gains `duration_ms` and `vendor` (`{status: none|pending|acknowledged|holds_data, provider_holds, attempts, last_error, next_retry_at, fail_next, mock: true}`).
- `GET /gov/api/vendor/<uid>`, `POST /gov/api/erasure/<uid>/vendor-retry` (PIN), `POST /gov/api/demo/vendor-fault {fail_next}` (PIN, demo control).
- `GET /gov/api/lineage/<uid>` and the dry run add a sixth kind of place: `{layer: "third_party", location: "vendor:sms_provider", found, action: "vendor_delete"}` (11 places in total).
- `GET /gov/api/erasure` requests gain `vendor_status`.
- `GET /gov/api/erasure/<request_id>/summary?lang=en|hi|kn`: plain-words summary for the person (counts and place names only, no personal values).
- `GET /gov/api/legal-hold/<uid>`: the order records kept for accounting and tax (order id, item, amount, status, date, keep-until).
- Ledger event types: `vendor.deletion_requested`, `vendor.deletion_pending`, `vendor.deletion_acknowledged` (attempt number and HTTP status only).
- `policy.json`: `legal_hold.orders_years` (8, a business assumption).

## DPDP alignment

- `GET /gov/api/dpdp-readiness[?as_of=YYYY-MM-DD]`: `{as_of, published, deadline: "2027-05-13", days_left, deadline_passed, timeline[], counts{built|partial|gap|not_applicable}, rules[{rule, title, in_force_from, in_force, status, build, gap, action}], source, date_note, guidance}`. 400 on a bad date.
- `GET /gov/api/notice`: draft privacy notice shaped on Rule 3 (`purposes[{purpose,label,data[],why,optional}]`, `withdraw`, `rights`, `grievance`, `complaint`, `kept_by_law`, `grievance_days`, `status`).
- `GET /gov/api/legal-hold/<uid>`: orders gain `gst_minimum_until` and `rule_8_3_personal_data_until`; response gains `gst_months` and `logs{min_days, text, rule_8_3_from}`.
- Regulator draft gains `board_intimation{step_1,step_2}`, `location_of_occurrence`, `broad_facts_and_reasons`, `findings_about_person_responsible`, `remedial_measures_to_prevent_recurrence`, `intimations_to_data_principals{drafted,sent,note}`, `no_risk_threshold`. Alert drafts gain a "What we have done so far" paragraph.
- `policy.json`: `legal_hold{gst_retention_months, orders_years}`, `logs{min_retention_days}`, `grievance_response_days`. The server refuses to start if `notice_hours` < 48, `grievance_response_days` > 90 or `min_retention_days` < 365.
- Consent decision: new reason `minor_tracking_barred` (analytics for under-18s, guardian or not).

## Rule 8(3) locked store

- `GET /gov/api/hold/<uid>`: `{rule_8_3{active, mode, override, effective_from, min_days, as_of}, holds[{hold_id, request_id, sealed_at, status held|purged, items_total, items_remaining, categories{db,log}, locations, next_delete_after, last_delete_after, purged_at, integrity_ok}], note, guidance}`. Counts and dates only; sealed values are never returned.
- `POST /gov/api/hold/purge` (PIN): deletes every sealed item whose date has passed (simulated clock); `{purged_items, holds[], as_of}`. `Scheduler.run` also does this and reports `holds_purged`.
- `POST /gov/api/demo/rule-8-3 {mode: on|off|auto}` (PIN): demo switch; returns the state.
- `POST /gov/api/erasure/<uid>` response gains `hold` (`null`, or `{hold_id, sealed_at, items, categories, locations, first_delete_after, last_delete_after}`). The certificate body gains `rule_8_3_hold` when a hold was made.
- Ledger: new event `hold.purged` (hold id and counts only). New table `holds` in the governance database.
- `policy.json`: `rule_8_3{mode: auto|on|off, effective_from}`.
