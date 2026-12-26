# THE CALLING binary media storage

The original web/ binary files remain tracked and buildable. The existing
Developer Test Site owns a private R2 binding (CALLING_MEDIA); no independent
public bucket/domain is exposed. A SHA-256-indexed key identifies immutable
bytes. The existing path remains the only public read route. GET and HEAD
serve the same MIME/cache policy, and MP3 range requests retain the previous
206/416 behavior. Unknown files, non-GET/HEAD media methods and arbitrary
upload attempts are rejected. The save API and DB are unrelated.

Initial migration: build a transitional package with KEEP_MEDIA_EMBEDDED=true,
publish only to the existing test site; GET each indexed asset to copy exact
embedded bytes with If-None-Match:* and verify each subsequent R2-backed full
GET SHA-256 against the tracked source files, plus BGM range requests. Keep
fallback if ANY file fails. After all are verified, set KEEP_MEDIA_EMBEDDED=false
and MEDIA_SEED_ONLY empty, rebuild and validate, deploy and repeat all reads.
Keep the transition saved version as a recovery point.

**Future new/changed assets:** leave KEEP_MEDIA_EMBEDDED=false. Set
MEDIA_SEED_ONLY to only the new or changed binary paths (leading slash, e.g.
'/samsonRig205.glb') for a transitional package. Publish that package,
verify each new asset's R2 full-content hash before removing those paths
from MEDIA_SEED_ONLY and republishing. Existing indexed asset hashes remain
available with no duplicate payload. Prefer unique versioned filenames for
changed media to avoid browser cache confusion. Never remove old objects or
tracked originals automatically. No need to re-inline the whole catalog.
An ingredient absent in R2 after cutover returns an explicit 503 rather than
a misleading binary response; reapply its seed-only fallback if necessary.

The maintained R2 binding and D1 DB name are independent: do not detach or
rename either. No new public sharing, no new payment, no save-data mutation.

## v245 approved Story paintings
One `story-world245.webp` and 12 versioned `story-chapter245-NN.webp` quality derivatives are tracked, with the full approved sources retained separately. The initial local build embeds only those 13 new paintings and the exact prior lobby fallback, never old unseeded catalog copies. On the existing same developer Site, verify each new path using an exact full GET SHA/byte length and `x-calling-asset-store: r2` on a subsequent GET. After ALL 13 verify, build with `CALLING_STORY245_R2_VERIFIED=1 npm run build` to remove only the new embedded copies and retain their SHA-keyed R2 metadata; old lobby fallback unchanged. Do not use this flag before verified availability. Never alter a user record or delete old R2 objects; old Eden art remains tracked.
