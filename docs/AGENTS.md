# CWI Contributor Instructions

These are the shared instructions for current CWI development. They apply to
the modpack and its participating source projects; project-specific instructions
remain in each project's own `AGENTS.md`.

## Start Here

- Read the relevant project's `AGENTS.md` and current handoff first, then follow
  the linked subsystem documentation only as needed.
- For native mod work, read [Modding Standards](docs/core_mods/MODDING_STANDARDS.md).
  For pack scripts, recipes or data, read [Pack And KubeJS Standards](docs/kubejs/DEVELOPMENT_STANDARDS.md)
  and the relevant parts of [the current API reference](docs/kubejs/kubejs.md).
- Use [the documentation index](docs/README.md) and [mod guides](docs/core_mods/INDEX.md)
  to find current ownership, dependencies, APIs and known limitations. Inspect
  actual source and installed dependencies before relying on old examples.
- The active pack is CWI 1.21.1. The original CWI 1.20.1 instance and separate
  legacy source projects are read-only references unless the user requests edits.

## Scope And Collaboration

- Refer to the person directing CWI work as “the user” in chats and project
  notes. Avoid using names inferred from computer accounts or filesystem paths.
- CWI Visual in `cwi-visuals-1.21.1` combines the former CWI Weather ash,
  particles and fog/mist with persistent appearance, as requested on 2026-11-13.
  Implement and deploy the combined mod from Visual. The standalone Weather
  archive is listed in the [Ash Weather guide](docs/core_mods/visual/ASH_WEATHER.md).
  Core retains gameplay/pollution and Menu title/loading screens.
- Worldgen Dev ships the Dynamic Waters integration from
  `cwi-worldgen-dw-1.21.1` to the main CWI 1.21.1 instance. The classic base
  remains in `cwi-worldgen-1.21.1` and the Streams variant in
  `cwi-worldgen-streams-1.21.1`. The legacy checkout is a read-only reference in
  `work/private-recovery/cwi-worldgen-legacy-1.21.1`. Check the [Worldgen
  guide](core_mods/CWI_WORLDGEN.md) for current installation and rollback records.
- Preserve existing uncommitted work, unrelated files and other agents' edits.
  Review the current state before changing shared files; use backups and hash
  comparisons when a project has no Git repository.
- Ask about unclear behavior or conflicting requirements until the intended
  result is understood. Proceed with already authorized work without repeatedly
  requesting confirmation. Preserve accepted decisions and exclusions.
- Keep work within the owning project. Coordinate interface changes; avoid
  parallel implementations of the same feature. Contact other chats only when
  the user authorizes that communication.
- Keep CBJS an independent, reusable addon. CWI-specific progression, recipes,
  registrations and artwork belong in Core or the pack rather than CBJS.
- Do not create new schematics, restore retired features, alter dependencies,
  launch a production game or modify saves as incidental cleanup or validation.
  Honor each project's existing launch restrictions.

## Files And Delivery

- Use the mod name and its own release version for CWI mod names and JARs; omit
  the redundant `+1.21.1` suffix in future releases. Keep Minecraft compatibility
  declared in loader metadata and documentation; preserve historical artifacts.
- Keep source and tests in their IDEA/Gradle projects. Keep runtime scripts,
  assets and configuration in their functional pack directories. Follow the
  approved [script layout](docs/kubejs/SCRIPT_ORGANIZATION.md); runtime moves
  require an explicit organization task with verified lifecycle and load order.
- Maintain native mod guides under `docs/core_mods/`, with topic subfolders where
  useful, and update both indexes. Group other docs by purpose under `docs/`.
  Keep documentation, private tools and evidence local, ignored and outside
  distributable JARs. Use uppercase snake case Markdown names under `docs/`,
  except `README.md`, `AGENTS.md` and the approved `kubejs/kubejs.md` reference.
- After authorized mod implementation, run appropriate checks, build the actual
  distribution JAR and directly replace that mod's old JAR in this pack's
  `mods/`. No further installation confirmation is needed. Keep verified
  rollback copies outside `mods/` and disposable build folders, preserve
  unrelated mods, and verify the installed hash and one intended mod ID.
- Installation requires the normal filesystem permissions. If blocked, retain
  a concrete checked update and explain the blocker; do not bypass it or claim
  delivery. Documentation-only work needs no mod build, install or game launch.
- Clean up after every testing session and before completing a task: stop owned
  test processes, including Node servers, watchers and child processes, and
  remove disposable test scripts, temporary mod copies,
  workspaces and outputs after checking active consumers. Bound scratch files
  and process lifetimes; handle failed or interrupted tests too. Ignored files
  still consume storage. Follow
  [Workspace Cleanup](core_mods/MODDING_STANDARDS.md#workspace-cleanup);
  preserve real source, maintained fixtures and required release/rollback files.
- Preserve all assets, including resource packs, shader packs, and assets for
  absent mods. Age, duplication, and lack of a current mod are insufficient
  reasons to list assets for removal. Obsolete language files may be cleaned up
  after checking their consumers. Leave Finder's `.DS_Store` files in place.
- Report what changed, what was verified, what is installed, and what still
  requires restart or runtime checking. Be concise. Compilation, installation
  and graphical/gameplay acceptance are separate facts.

## Documentation Maintenance

- Update the existing authoritative guide rather than adding duplicate reports.
  Keep general rules here, modding process in the modding standard, and feature
  details or current version information in individual guides.
- Consolidate duplicates and delete useless or redundant Markdown after checking
  unique content, readers and build inputs. Retain sanitized history only for
  useful decisions, research, provenance or limitations. Record concise portable
  moves/deletions/replacements and repair links; keep recovery snapshots outside
  maintained docs and publication paths. Historical plans do not authorize work.
- Omit personal identifiers, home/temporary paths, account/contact details and
  secrets from docs, evidence and retained history. Use relative paths or neutral
  `PACK_ROOT`/`PROJECT_ROOT` placeholders; preserve required upstream attribution.
