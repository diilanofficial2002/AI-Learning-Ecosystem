# Obsidian Graph View

[Documentation index](../index.md) | [Documentation guidelines](./documentation-guidelines.md)

Open the project root as the Obsidian vault, then open Graph View. Do not open docs/ as a separate vault. Notes are assigned automatically in the order below.

| Color | Group | What belongs there |
| --- | --- | --- |
| Hot pink (#FF47A6) | Documentation index | docs/index.md, the main entry point. |
| Bright blue (#438BFF) | Architecture | docs/architecture/: system design, interfaces, and architecture decisions. |
| Orange (#FF922B) | Team guides | docs/guides/: workflow, documentation rules, and this graph guide. |
| Lime (#79DE35) | Features | docs/features/: the feature index and one note per feature. |
| Violet (#BB74FF) | Other notes | Root and component READMEs and other notes not matched by a group above. |

## Add or change a note

1. Put it in the existing group that matches its purpose, and link it from the main or feature index. Do not change the graph preset for every note.
2. For a feature change, keep one feature note even if the work spans several components. Link from each relevant component README to that note. In the note, link to the key implementation and test files when the files exist and the renderer supports them; otherwise give exact repo-relative paths. Do not create note nodes or duplicate docs for individual functions.
3. Check that the index can reach the new note, and that the code and test pointers are correct before committing. If a new top-level group is needed, agree it with the developer and update the root graph preset and this legend together.

Only the project-root .obsidian/graph.json is shared. Keep workspace layouts and all other Obsidian preferences local. When changing graph.json, clear any personal search terms and do not add machine-specific paths.
