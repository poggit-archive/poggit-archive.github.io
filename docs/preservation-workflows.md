# Capture and recovery workflows

These procedures change the archive dataset or its published artifacts. Run them deliberately, review their outputs, and preserve provenance with every recovered item.

## Preserve site media and downloads

Preservation updates are explicit operations, separate from normal builds:

```powershell
# Optional: recover images from the verified PHAR cache, using PHP >= 8.
python scripts/import_phar_media.py --php path/to/php.exe
npm run preserve:media
python scripts/recover-media-from-git.py
node scripts/finalize-media.mjs
python scripts/preserve_downloads.py
npm run build
```

Captures are resumable under `archive/`, use content hashes, and keep upstream URLs and revision evidence. Use `node scripts/preserve-media.mjs --retry-missing` only for a deliberate follow-up attempt. Review changed assets and manifests before committing. Builds never silently replace preserved bytes with upstream changes.

The generated `dist/` directory is portable to another static host. GitHub remains the current hosting/CI platform and the fallback store for large plugin Git ZIPs; npm is needed when installing build tools. Live external services and GitHub's historical CI/review data are not complete offline archives.

## Capture metadata

Requires Python 3.10+ and no third-party Python packages.

```powershell
python .\scripts\poggit_archive.py snapshot
```

The command writes an immutable UTC snapshot under `data/snapshots/`, plus `data/api/v1/current.json`. It fetches only the two catalog endpoints, validates their shape, computes SHA-256 digests, records counts, and writes a source-repository inventory. Default pacing is two seconds between requests. Use `--delay` only to make it slower unless Poggit publishes a documented allowance.

## Download original PHARs

Begin with a small batch and inspect the saved results before a full run:

```powershell
python .\scripts\poggit_archive.py download --kind plugins --limit 10
python .\scripts\poggit_archive.py download --kind virions --limit 10
```

Continue in later batches with `--offset N --limit N`; already uploaded files are skipped. `--limit 0` processes the selected rows sequentially, so it can run for hours. Downloads are resumed from `.part` files when the origin supports byte ranges. Per-item status, SHA-256, and remote URL are written to the snapshot's `downloads-*.json` file. Stop on a rate-limit response and wait before starting another run.

Use `--publish-every 20` to upload and verify each group of completed PHARs, then delete its local files. Source ZIP downloads use the same option with a smaller batch such as `--publish-every 3 --max-mib 100`. The publisher uses 900 assets per release to stay below GitHub's 1,000 asset limit. It rejects an asset at or above 2 GiB. Files with a missing or mismatched remote digest remain local.

Without `--publish-every`, downloaded files stay locally at:

- `archive/downloads/plugins/<release-id>/<name>-<version>.phar`
- `archive/downloads/virions/<owner-repo-project-version>/<name>-<version>.phar`

## Find source backups in pm-pl

`gh` must be authenticated with permission to read the `pm-pl` organization. The inventory uses the paginated GitHub REST API and stores only repository identity, fork/parent, archive state, branch, and update time:

```powershell
python .\scripts\map_pm_pl.py
```

The result is `source-map.json` for the current Poggit snapshot. It links candidates by repository ID, exact name, or repository basename; basename matches are candidates only. It does not claim that a candidate contains the recorded `build_commit`. Check the commit and license before using a candidate.

Download exact source snapshots in small batches:

```powershell
python .\scripts\fetch_sources.py --limit 10
```

For each recorded build commit, this tries the original GitHub repository first and then its `pm-pl` basename candidate if the original cannot serve that commit. ZIP files are stored under `archive/sources/<repo-id>/<commit>.zip`, are not extracted, and get a SHA-256 entry in `source-downloads.json`. The default size ceiling is 100 MiB per ZIP. Large/all-history imports can take hours and consume substantial disk; use `--repo-id`, `--offset`, `--limit`, `--delay`, and `--max-mib` deliberately. This captures source at Poggit build commits, not the full Git commit history.

### Recover source from other public backups

If both the original repository and its `pm-pl` candidates lack a build commit, check other public forks. `source-recovery-candidates.json` maps exact `repo-id@commit` keys to backup repository names. Confirm that GitHub can serve the recorded commit from each backup before adding it. A matching plugin name or version alone is insufficient.

```powershell
python .\scripts\fetch_sources.py --candidates-file .\data\snapshots\2026-10-14T20-07-25Z\source-recovery-candidates.json
```

The downloader checks each new ZIP's commit directory, expanded size, and CRC integrity. Preserve the release's declared license and the source's license notices. Empty or missing license documents display **No License**. Records explicitly marked `license_review_required` for unresolved custom terms stay local and are skipped by the downloader, publisher, and remote reconciliation. After resolving the record, restore `status: "downloaded"` to make the file eligible for publication.

Use `publish_artifacts.py --kind sources --key-file <keys.txt> --keep-local` to publish a reviewed batch. The key file contains one exact source key per line; selecting a batch preserves the existing release shards. `source-recovery.json` records the investigation, recovered commits, and unresolved items for this snapshot.

### Recover exact source from Software Heritage

Software Heritage can retain a Git revision after its GitHub repository and forks become unavailable. `software-heritage-revisions.json` records the results of looking up the missing build commits through its revision API. Request and download directory bundles with:

```powershell
python .\scripts\recover_swh_sources.py --revision-file .\data\snapshots\2026-10-14T20-07-25Z\software-heritage-revisions.json --phase request
python .\scripts\recover_swh_sources.py --revision-file .\data\snapshots\2026-10-14T20-07-25Z\software-heritage-revisions.json --phase recover
```

Vault bundles may take time to prepare; rerun the recovery phase after cooking finishes. The recovery tool rebuilds each Git blob and tree hash from the downloaded files and file modes, and requires the root tree ID to match the recorded revision. It creates a deterministic ZIP while preserving the Git file bytes. The ZIP container is reconstructed; its provenance is recorded in `source-downloads.json`. Publish these exact source snapshots with `--kind sources`.

### Recover distribution source from PHARs

When an exact Git source snapshot is unavailable, recover the files distributed in the verified original PHAR:

```powershell
python .\scripts\recover_phar_sources.py
python .\scripts\publish_artifacts.py --kind recovered-sources --key-file <release-ids.txt> --keep-local
```

This requires PHP 8 or later with Phar support. The tool reads archive entries without executing the plugin or its stub and without deserializing PHAR metadata. It verifies the original PHAR SHA-256 and size, creates a deterministic ZIP, and reopens it to compare every packaged file byte for byte. Each ZIP contains `distribution/`, `RECOVERY.json` with per-file hashes and attribution, and a short explanation of its scope. Results are recorded by release ID in `recovered-sources.json`.

The catalog prefers exact archived source and otherwise displays a separate **Source from PHAR** link. These distribution trees may omit repository files or contain bundled libraries and build-time changes. Empty or missing license information displays **No License**; original license metadata remains available in the data. `source-recovery-followup.json` records the additional investigation and distinguishes exact Git source from recovered PHAR contents.

The [19-plugin recovery audit](source-recovery-2026-10-19.md) records further Software Heritage, Wayback and historical fork checks. Its machine-readable evidence is in `source-recovery-deep-audit.json`; related source from a different revision remains separate from exact release source.

### Preserve virion sources and rebuild missing PHARs

The [initial virion recovery report](virion-recovery-2026-10-19.md) and [follow-up investigation](virion-recovery-followup-2026-10-19.md) cover 259 separate source ZIPs, twelve newly rebuilt PHARs across the two batches and six unresolved entries. Virion source provenance is stored separately from plugin source in `virion-source-downloads.json`. The interface distinguishes **Archived source**, **Rebuild source**, and **Source from PHAR**; every link targets a verified archive asset.

The portable `virion-source-plan.json` pins source revisions and records their evidence. Recover sources with:

```powershell
python .\scripts\recover_virion_sources.py --plan .\data\snapshots\2026-10-14T20-07-25Z\virion-source-plan.json --phase git
python .\scripts\recover_virion_sources.py --plan .\data\snapshots\2026-10-14T20-07-25Z\virion-source-plan.json --phase swh-request
python .\scripts\recover_virion_sources.py --plan .\data\snapshots\2026-10-14T20-07-25Z\virion-source-plan.json --phase swh
python .\scripts\recover_virion_sources.py --plan .\data\snapshots\2026-10-14T20-07-25Z\virion-source-plan.json --phase phar --php <php-path>
```

Source recovery uses the Python standard library. Building additionally requires PyYAML and PHP with Phar and YAML support. Use a clean VirionTools checkout pinned to `d3bcaa5bbe5344996fb06b6192ca37be980dd7eb` and a key file containing the requested virion IDs:

```powershell
python .\scripts\build_recovered_virions.py --compiler <VirionTools-checkout> --php <php-path> --key-file <virion-ids.txt>
python .\scripts\publish_artifacts.py --kind rebuilt-virions --keep-local
python .\scripts\publish_artifacts.py --kind virion-sources --keep-local
```

The builder checks the catalog name, version and namespace, records staging adjustments, and reopens each PHAR to compare included source bytes. It never executes target library code. Published reconstructions are recorded in `rebuilt-virions.json`; only verified uploaded records belong in each item's `downloads-virions.json` `rebuilt_artifact` field. Original download status and reconstructed artifact status remain separate.

Search the archived plugin PHARs for embedded copies with:

```powershell
python .\scripts\scan_embedded_virions.py --php <php-path> --workers 4
```

This scanner checks each original PHAR's size and SHA-256 before reading entries. It searches the ten follow-up targets by namespace and repository signatures, including shaded prefixes, and saves matching file bytes unchanged under `archive/virion-recovery/embedded/`. Checkpoints allow later scans to resume. A match identifies a candidate copy; it does not establish a library version, complete repository tree or original build revision. The scan reads GitHub archive assets and makes no requests to Poggit.
