# Preservation model, coverage, and gaps

This is the detailed reference for what the archive captured, how provenance is represented, and which gaps remain.

## Preservation model

- Plugin metadata comes from Poggit's public `releases.json` API. Each row is one approved plugin version; the endpoint does not expose rejected/private submissions.
- The virion feed is Poggit's visible ranked `/v?top=300` page. It is a top-300 popularity view, not a complete export of every virion or historical virion version.
- `repo_id`, `repo_name`, and `build_commit` are retained to identify the source revision used for each release. A pm-pl match is only a candidate until the commit is checked.
- Original `.phar` files are downloaded unchanged and get a SHA-256 digest. Rebuilt virion PHARs are separate artifacts, shown as “Rebuilt PHAR,” and must never be labeled as Poggit's originals. Their source commit, virion version, builder, dependencies, and SHA-256 are recorded under `rebuilt_artifact` in the download data.
- Verified PHAR and source ZIP files are stored as GitHub release assets in `poggit-archive/artifacts`. The publisher deletes each local copy only after GitHub reports the matching digest and byte size.
- Empty or missing license documents are recorded as **No License** while preserving upstream metadata and author/source attribution. This label records the absence of a license document; it does not assign a license. Nonempty custom license terms remain recorded for review.

## External dependencies and local mirrors

Browsing the catalog, plugin detail pages and Memory no longer requests images, scripts, fonts, styles or data from Poggit, GitHub's raw/camo image hosts or external CDNs. A production Content Security Policy enforces same-origin runtime resources. Normal builds use committed captures and do not download images or documents; the Memory sprite sheets are generated from local images.

- **6,643 image contexts** are tracked by original URL and release revision: **5,763 preserved**, **758 explicitly reconstructed snapshot labels**, and **122 unavailable**. Contexts deduplicate to **2,180 displayed image files**. Own-repository images are pinned to the recorded build commit; 339 contexts were recovered from verified Git source ZIPs. External images/badges captured later retain their capture date rather than being presented as historical release-time bytes.
- The [missing-image follow-up](media-recovery-2026-10-19.md) recovered **239 of the 373 previous gaps**: 100 tied to original release source revisions, 38 Wayback captures, and 101 PHAR/other-revision images with explicit provenance. **All 3,906 recorded release icons now have a local image**; three of the last seven use an icon from another revision, clearly marked as unverified for the requested release. The [public recovery report](https://poggit-archive.github.io/preservation/#media-recovery) retains evidence and the remaining 122 gaps. The [Chrome recheck](media-chrome-recheck-2026-10-19.md) added **12 more contexts** (11 original-URL Wayback captures and one related copy), bringing recovery from the original 373 gaps to **251**. All **33 Genboy contexts** remain unavailable after the domain index and archived Festival pages were checked. Large original GIFs are retained separately, with local animated WebP previews.
- **5,562 download URLs** have checksum-verified same-origin copies: all **5,021 plugin PHARs**, **259 original/rebuilt virion PHARs**, **259 virion source ZIPs**, and **23 PHAR-derived plugin source ZIPs**. Original/rebuilt provenance stays unchanged. GitHub release assets remain backups. Full plugin Git source ZIPs (~883 MiB) stay in the project-owned artifact repository because they cannot fit alongside the site within GitHub Pages' 1 GB limit.
- Original descriptions, changelogs, manifests, license files and release metadata are exported under `/plugin-documents/`. Raw archived HTML, including the original virion listing, is served as `.html.txt` so viewing it cannot invoke old Poggit/CDN scripts.
- Captured Poggit plugin/version/resource links are rewritten to preserved equivalents. Dev Build links open the saved build record. Unmatched historical references point to the preservation explanation. Profiles, issues, Discord, videos and donation pages remain optional external links, without embedded widgets.
- Missing images always use a local placeholder, with no fallback request to an upstream host. Reconstructed Poggit badges are labeled as archive snapshot information and remain distinct from captured originals.

See the live [preservation status](https://poggit-archive.github.io/preservation/), the [audit notes](external-dependencies-2026-10-19.md), [`media-mirror-report.json`](../data/snapshots/2026-10-14T20-07-25Z/media-mirror-report.json), [`media-mirror.json`](../data/snapshots/2026-10-14T20-07-25Z/media-mirror.json) and [`file-mirror.json`](../data/snapshots/2026-10-14T20-07-25Z/file-mirror.json). Every build verifies local media/download checksums and audits generated HTML/CSS, Memory sheet references and local navigation/download targets; the public result is `/dependency-audit.json`.

## Remaining preservation gaps

Status checked on **19 October 2026**, for snapshot [`2026-10-14T20-07-25Z`](../data/snapshots/2026-10-14T20-07-25Z/). Counts cover **1,450 plugin projects / 5,021 releases** and **265 virion catalog entries**. The virion count covers the captured ranked feed, not every virion ever published.

| Missing material | Plugins | Virions |
| --- | ---: | ---: |
| Source ZIP in any preserved form | **0** | **6** |
| PHAR, including a verified reconstruction | **0** | **6** |
| Original Poggit PHAR only | **0** | **52** |
| Git source at the original Poggit build revision | **19 projects / 23 releases** | **51 entries** |

For plugins, **4,998 releases** have exact archived Git source. The remaining **23 releases** have separately preserved **Source from PHAR** ZIPs and original PHARs. Their distribution files are available, but the complete repository trees at their original build revisions remain missing.

For virions, **214 entries** have source at the original Poggit build revision, **44** have Git source used for reconstruction with the original Poggit revision unconfirmed, and **1** has source recovered from a PHAR. The remaining **6** have neither a source ZIP nor an original/rebuilt PHAR. Thus **259/265 entries** have both a source ZIP and a PHAR; the **51** entries lacking confirmed original-build Git source comprise those 44 reconstructions, one PHAR-derived source and six unresolved entries. PHAR coverage comprises **213 originals and 46 reconstructions**. The **52 missing original PHARs** comprise those 46 reconstructed entries and the six unresolved entries.

### Plugin descriptions, changelogs and images

| Missing material | Current gap |
| --- | --- |
| Entire description document | **1 project / 1 release:** MailSystem 1.0.0, release **13728** |
| Images within descriptions | **122 image contexts / 114 distinct capture URLs**, affecting **59 projects / 155 releases** |
| Missing-image placements across release descriptions | **259 placements**; a context can occur in several releases or more than once in a document |
| Latest captured release has missing description images | **47 projects** |
| Genboy images within the remaining image gap | **33 contexts** |
| Images within preserved changelogs | **0 unavailable image placements** |
| Changelog document | **1,385 releases**: **1,372 first captured releases** and **13 later releases** |
| Icon with a recorded URL but no local image | **0 of 3,906 recorded release icons** |

The archive retains **5,020 nonempty descriptions** and **3,636 changelogs** for its 5,021 plugin releases. A missing changelog record does not establish that a changelog once existed and was lost; most such records are the first captured release of their project. MailSystem's original PHAR, manifest and metadata remain available despite its missing description.

An image context is keyed by its source URL and, where applicable, the release revision. It is distinct from a plugin, a physical image file and a placement inside a document. All **155 releases** affected by the remaining 122 image contexts have missing images in their descriptions. Missing images use local placeholders. The media inventory also contains **758 reconstructed snapshot labels**; these preserve recorded metadata rather than original badge bytes.

Separately, **1,115 releases** did not record an icon URL; **373 projects** have no recorded icon URL in any captured release. These use the default icon and are outside the 3,906 recorded-icon denominator. Their absent metadata is distinct from an image capture failure.

Review records, developer replies and historical Poggit CI logs/UI were not preserved in the imported datasets. A preserved description can still refer to optional external videos, support services or other material outside this archive's coverage.

Document counts come from [`plugin-details-report.json`](../data/snapshots/2026-10-14T20-07-25Z/plugin-details-report.json) and the release records in [`plugin-details.json.gz`](../data/snapshots/2026-10-14T20-07-25Z/plugin-details.json.gz). Image gaps, affected releases and original URLs are retained in [`media-mirror.json`](../data/snapshots/2026-10-14T20-07-25Z/media-mirror.json), [`media-mirror-report.json`](../data/snapshots/2026-10-14T20-07-25Z/media-mirror-report.json) and the [public preservation report](https://poggit-archive.github.io/preservation/).

### Plugins still missing exact Git source

All releases below already have original PHARs and source ZIPs recovered from those PHARs. The outstanding gap is the exact Git source tree.

| Plugin | Original repository | Affected release versions |
| --- | --- | --- |
| KeepInv | `AstraMCPE/KeepInventory` | 1.0.0 |
| LuckyPouches | `ecstsylove/LuckyPouches` | 1.0.1, 1.0.0 |
| OnePlayerSleep | `ecstsylove/OnePlayerSleep` | 1.0.0 |
| HiveCorruptor | `JustTalDevelops/HiveCorruptor` | 1.0.0 |
| PlayerSkinStealer | `mote166/SkinStealer` | 1.0.0 |
| AutoSmelt | `OguzhanUmutlu/AutoSmelt` | 1.0.0 |
| BoostBlock | `OguzhanUmutlu/BoostBlock` | 1.0.0 |
| ChatLevel | `OguzhanUmutlu/ChatLevel` | 1.0.0 |
| ChorusPlant | `OguzhanUmutlu/ChorusPlant` | 1.0.0 |
| CommandEditor | `OguzhanUmutlu/CommandEditor` | 1.0.2, 1.0.1 |
| OneBlockAFK | `OguzhanUmutlu/OneBlockAFK` | 1.0.0 |
| RandomDrops | `OguzhanUmutlu/RandomDrops` | 1.0.1, 1.0.0 |
| RobotVerification | `OguzhanUmutlu/RobotVerification` | 1.0.0 |
| StopLag | `OguzhanUmutlu/StopLag` | 1.0.0 |
| WorkersDemo | `OguzhanUmutlu/WorkersDemo` | 1.0.1, 1.0.0 |
| AntiEnchantmentAbuse | `radondev/AntiEnchantmentAbuse` | 1.1.0 |
| ClearPlayer | `radondev/ClearPlayer` | 1.0.0 |
| PlotRating | `skillDev5235/PlotRating` | 1.1 |
| CoinsSystem | `VazziDE/CoinsSystem` | 1.2.0 |

The [plugin recovery audit](source-recovery-2026-10-19.md) records the investigation. Exact build commits and PHAR-derived source ZIPs are tracked separately in [`source-downloads.json`](../data/snapshots/2026-10-14T20-07-25Z/source-downloads.json) and [`recovered-sources.json`](../data/snapshots/2026-10-14T20-07-25Z/recovered-sources.json).

### Virions still missing both source and PHAR

| Original repository / project | Catalog version |
| --- | --- |
| `vosaka-php/vosaka` / vosaka | 1.9.0 |
| `ZetNex/Map` / Map | 1.0.1 |
| `Jasson44/TelegramBotAPI` / TelegramBotAPI | 1.0.0 |
| `Tobias-2006/CommandArguments` / CommandArguments | Not recorded (`latest` catalog entry) |
| `kenzeve/ReplayLib` / ReplayLib | 1.0.0 |
| `InkoHX/Krul` / Krul | 0.1.0 |

The [virion development investigation](virion-development-recovery-2026-10-19.md) checked development PHARs outside the approved release catalog, historical forks, Wayback and Software Heritage. It recovered additional SHA candidates and class-name metadata, but no source or PHAR for these six entries. The [Chrome source recheck](source-wayback-chrome-recheck-2026-10-19.md) subsequently completed the four exact-SHA Wayback URLs left unverified after HTTP 429: each returned an empty CDX index and no Availability snapshot.

See [`virion-development-recovery.json`](../data/snapshots/2026-10-14T20-07-25Z/virion-development-recovery.json) for evidence and historical pending URLs, [`virion-source-plan.json`](../data/snapshots/2026-10-14T20-07-25Z/virion-source-plan.json) for revision candidates, and [`virion-source-downloads.json`](../data/snapshots/2026-10-14T20-07-25Z/virion-source-downloads.json) for preserved source and revision scope. A metadata record, matching name or historical SHA candidate alone does not count as recovered source.

### Recovery opportunities still open

These gaps are the result of the documented searches, not proof that every possible copy has disappeared. The Chrome image pass recovered another 12 contexts after earlier connection failures and MIME filtering had hidden usable captures. The later [source recheck](source-wayback-chrome-recheck-2026-10-19.md) completed **all 41 previously unverified URLs** (37 plugin URLs and four virion URLs) using both CDX and Availability in Chrome. All returned no capture; **zero URLs remain unverified in this batch**, and **no additional source or PHAR was recovered**. Original rate-limit observations and the resolved navigation timeout remain in [`source-wayback-chrome-recheck.json`](../data/snapshots/2026-10-14T20-07-25Z/source-wayback-chrome-recheck.json) and its linked baseline audits.

- **Explore additional web archives.** The [assessment of eleven archive services](archive-services-assessment-2026-10-19.md) identifies Arquivo.pt and Common Crawl as further research routes. Software Heritage and GH Archive have already supplied source or historical evidence in earlier passes. The sampled checks of the additional services recovered no new payload; their coverage has not been exhausted.
- **Inspect additional development distributions and server backups.** The prior virion investigation checked selected external packs, not every historical development PHAR. The recorded namespaces, class names and SHA candidates can identify a new matching copy if another distribution becomes available.
- **Check further Git mirrors, histories and media variants.** A surviving fork or bundle may retain a requested commit; a renamed image, thumbnail, resized upload or alternate host may preserve missing media. The Genboy index and Festival pages checked so far did not expose the missing images.
- **Obtain original backups from maintainers or archive operators.** A Git bundle, source ZIP, original PHAR, media backup or export of Poggit CI build/resource records could supply evidence unavailable in public searches. No outreach has been sent as part of these investigations.

Any additional capture must retain its source, revision scope and checksum. A related revision, reconstructed distribution or replacement image remains labeled separately from an exact original.

## Poggit request and build limits

Poggit's API documentation specifies the read endpoints and `/r/{resourceId}` resource URLs, but does not publish a numeric request quota. The importer therefore uses one sequential request at a time, waits two seconds between requests by default, honors `Retry-After` by stopping instead of retrying, and stops on HTTP 403/429. It retries transient server/network errors with exponential backoff. Do not increase concurrency or run multiple importers against Poggit.

Poggit's UI source currently declares build-side limits of 2 MiB per PHAR, 10 MiB per zipball, and 5 MiB per raw virion, as well as weekly build/project ceilings. Those limits concern Poggit's build/submission service, not reading old `/r/` artifacts. This archive imports existing artifacts and does not submit or rebuild them through Poggit. Historical files are measured as downloaded; the current UI constants are not used as a validation rule.
