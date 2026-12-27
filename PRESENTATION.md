# BARROS Surface • Public presentation v1

This release gate extends Surface v0.1.0 without changing its component or runtime contract. It records BRS-SURFACE-PRESENTATION-003 after BRS-SURFACE-ROLLOUT-002. See [EIL-132](https://barros-intervention-ledger.netlify.app/#record/EIL-132).

## Select the destination

Follow the public repository’s actual demo link. Confirm its project, host, visibility and final route. A library linking to a consumer does not acquire a demo. Exclude stale links, redirected unrelated content, account previews and private installations. Preserve the last release and deployment IDs. Never deploy an application backend as a branding change.

## Five release checks

1. Exercise the primary task on desktop with a clean context. Compare deployment file hashes with the approved build and inspect response headers and functions.
2. Repeat on mobile. Check keyboard reachability, clipping and layout. Record engine, viewport and physical device checks separately.
3. Ship a distinctive opaque full-bleed pine mark. Keep the symbol inside the central 80% diameter, without pre-rounded corners. Supply 32px favicon, 180px Apple touch PNG and 192px and 512px PNGs. The 512 image can also be maskable if the symbol is safe. Retain stable application ID, scope, display mode, names, orientation, background, theme and launch route. Check Fieldnote at /open.html and preserve landscape fullscreen games.
4. Use an actual public scene or synthetic workspace screenshot, product mark, short name, purpose and BARROS signature on a dedicated 1200 × 630 card. Serve canonical, Open Graph and large X properties in the initial HTML. Use absolute public HTTPS image URLs, no credentials and no tracking. The [head template](presentation/head.html), [vector](presentation/symbol.svg) and [static installer](presentation/install.mjs) exemplify this contract. Replace all product data and assets before adoption.
5. Inspect the repository README, preview, demo URL, recovery instructions, release record and immutable source revision anonymously. Attach evidence to a sanitized receipt.

## Validation

Run from this checkout with Python 3 and curl. Replace the URL and distribution directory for each product. Pass --entry with a same-site alias when testing additional entry points. The second check uses local files alone. The third retrieves published HTML and assets and compares them to the tested files.

~~~sh
python3 -B tools/test_presentation.py
python3 -B tools/presentation.py https://barros-surface.netlify.app/ --dist dist
python3 -B tools/presentation.py https://barros-surface.netlify.app/ --dist dist --live
~~~

Stop on missing or duplicate tags, broken or redirected assets, malformed images, wrong dimensions, manifest or launch errors, or byte drift. Verify actual decoding and visual composition in a browser as well. Use content hashes in filenames, revalidate HTML and manifests, rotate worker caches on asset changes and preserve existing routes. Third-party cards may retain old art until recrawled. Check a fresh iOS install separately from an existing shortcut. If an old icon persists, check local data and recovery before removing only the old shortcut and adding it again from Safari. Never clear application data as a branding fix.

## Reference gallery

![Application marks](docs/identity-icons.jpg)

![Link previews](docs/identity-cards.jpg)
