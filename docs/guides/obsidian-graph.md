# Obsidian Graph View

[Documentation index](../index.md) | [Documentation guidelines](./documentation-guidelines.md)

Open Graph View in either the project vault or the docs-only vault. New notes pick up a color automatically from their folder. In the docs-only vault, the graph shows documentation; open the project root as a vault to include component READMEs too.

| Color | Group | What belongs there |
| --- | --- | --- |
| 🟣 Purple | Documentation index | docs/index.md, the main entry point. |
| 🔵 Blue | Architecture | docs/architecture/: system design, interfaces, and architecture decisions. |
| 🟠 Orange | Team guides | docs/guides/: workflow, documentation rules, and this graph guide. |
| 🟢 Green | Features | docs/features/: the feature index and one note per feature. |
| ⚪ Default | Other notes | Root and component READMEs stay with the code they explain. |

## Add or change a note

1. Put it in the existing group that matches its purpose, and link it from the main or feature index. Do not change the graph preset for every note.
2. For a feature change, keep one feature note even if the work spans several components. Link from each relevant component README to that note. In the note, link to the key implementation and test files when the files exist and the renderer supports them; otherwise give exact repo-relative paths. Do not create note nodes or duplicate docs for individual functions.
3. Check that the index can reach the new note, and that the code and test pointers are correct before committing. If a new top-level group is needed, agree it with the developer and update both graph presets and this legend together.

Only graph.json is shared in each .obsidian folder. Keep workspace layouts and all other Obsidian preferences local. When changing graph.json, clear any personal search terms and do not add machine-specific paths.
