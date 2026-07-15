# bevp-verifier

Offline OpenTimestamps / BEVP experience verifier (**MIT**).

Uses `@bevp/ots` from the sibling `bevp-protocol` checkout. After `npm run build`,
`dist/index.html` is a single-file page you can save and open offline.

## Develop

```bash
cd ../bevp-protocol && npm install
cd ../bevp-verifier
npm install
npm run dev
```

## Build single-file HTML

```bash
npm run build
# → dist/index.html
```

## Verify flow

1. Export `.ots` from Eternal Vows certificate.
2. Paste `evidence_root` (or drop the original hashed bytes).
3. Tap **Verify** — pending calendar proofs report digest match but not Bitcoin attestation yet.

Organization: [bevp-org](https://github.com/bevp-org) · Parent docs: [bevp](https://github.com/bevp-org/bevp)
