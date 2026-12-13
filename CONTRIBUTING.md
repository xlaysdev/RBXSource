# Submit a script to RBXSource (no fork needed)

1. Open https://xlaysdev.github.io/RBXSource/submit.html.
2. Fill in the title, creator, category, descriptions, tags, version, and original Luau code.
3. Click **Generate submission JSON**. Your browser downloads a JSON file.
4. Click **Submit on GitHub** on the page, or open https://github.com/xlaysdev/RBXSource/issues/new?template=script-submission.md.
5. Open the downloaded JSON file in a text editor, copy all its contents, and paste it into the issue's **Submission JSON** box.
6. Submit the issue. That's it—no fork, branch, or pull request required.
7. A maintainer reviews the submission and may ask for edits, decline it, or add an approved script to the public catalog.

## What the form collects
- Unique lowercase script ID (generated from the title)
- Title, creator, short and full description
- Category and tags
- Version and submission date
- Luau code

Requirements, usage, and changelog are no longer required on the submission form. The JSON keeps compatible empty/default values for the site's existing script detail layout.

## Review guidelines
- Share code you created or have permission to redistribute.
- Submit scripts for your own Roblox experiences, Studio tools, learning, or authorized environments.
- No exploit behavior targeting other experiences, disruption, credential theft, hidden data collection, or security/protection bypass.
- Don't include passwords, API keys, private data, or obfuscated payloads.
- Include clear code and explain its purpose in the description.

RBXSource is a static GitHub Pages website, so the form cannot safely write directly into the repository. GitHub Issues provide a simple submission inbox without requiring contributors to fork the repo. A maintainer reviews and manually publishes accepted scripts.
