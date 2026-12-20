# Obsidian Graph View

[Documentation index](../index.md) | [Documentation guidelines](./documentation-guidelines.md)

Open the project root as the Obsidian vault, then open Graph View. Do not open docs/ as a separate vault. Notes are assigned automatically in the order below.

| Color | Group | What belongs there |
| --- | --- | --- |
| Hot pink (#FF47A6) | Entry points | Root README and docs/index.md. |
| Bright blue (#438BFF) | Architecture | System design and decisions. |
| Orange (#FF922B) | Team guides | Development workflow and documentation guides. |
| Lime (#79DE35) | Features | Feature index and feature notes that link to code and tests. |
| Cyan (#16D9F5) | Web | Notes and READMEs under apps/web/. |
| Coral red (#FF5058) | API and worker | Notes and READMEs under apps/api/. |
| Gold (#FFD43B) | AI service | Notes and READMEs under services/ai/. |
| Mint (#00D6A3) | Database | Notes and READMEs under db/. |
| Violet (#BB74FF) | Infrastructure | Deployment and CI notes under deploy/ or .github/. |
| Orange (#FF922B) | Agent instructions | Root AGENTS.md, grouped with team guides. |

Graph View primarily shows notes. A source or test file does not need its own node: keep a relative link or exact repository path in the feature note and link the component README back to that note. Files without a matching group keep the app theme color.

## Add or change a note

1. Put it in the existing group that matches its purpose, and link it from the main or feature index. Do not change the graph preset for every note.
2. For a feature change, keep one feature note even if the work spans several components. Link from each relevant component README to that note. In the note, link to the key implementation and test files when the files exist and the renderer supports them; otherwise give exact repo-relative paths. Do not create note nodes or duplicate docs for individual functions.
3. Check that the index can reach the new note, and that the code and test pointers are correct before committing. If a new top-level group is needed, agree it with the developer and update the root graph preset and this legend together.

Only the project-root .obsidian/graph.json is shared. Keep workspace layouts and all other Obsidian preferences local. When changing graph.json, clear any personal search terms and do not add machine-specific paths.
