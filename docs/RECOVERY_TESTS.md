# Recovery and acceptance gates
- Local PostgreSQL archive: user confirmed full read and SHA256; actual restore not tested.
- Before production activation: export private Storage objects and Edge source/config to a private destination; retain secrets securely outside GitHub. Do not rotate or alter Hop credentials.
- Test V3.5: valid seed/import, malformed nested entries, duplicate IDs, HTML payload in icon and ID, unreadable local data remains untouched, export round trip, offline cache.
- Sync: explicit initial upload, no demo upload, revision compare-and-swap, two-client conflict, account switch, network failure, anonymous and unauthorized access.
- Same-origin Hop/KOMPTE is not a security boundary. No production DDL or deployment yet.
