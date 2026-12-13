# Contributing scripts to RBXSource

Thanks for sharing with the community! Contributions are reviewed before they appear on the public website.

## Submit from the website
1. Open https://xlaysdev.github.io/RBXSource/submit.html.
2. Fill in the script metadata and paste your original Luau code.
3. Click **Generate submission file**. Your browser downloads a JSON file named after the script.
4. Sign in to GitHub and open the [RBXSource repository](https://github.com/xlaysdev/RBXSource).
5. Click **Fork** to create your own copy. (If you already have a fork, sync it with the latest `main` first.)
6. In your fork, create a branch such as `add/my-script-name`.
7. Upload the downloaded JSON into `data/submissions/` using a lowercase kebab-case filename, for example `data/submissions/my-script-name.json`. Do not edit the public `data/scripts.json` catalog directly unless you're an authorized maintainer.
8. Commit the branch, then click **Contribute → Open pull request** and target `xlaysdev/RBXSource:main`.
9. Fill in the PR template, describe what the script does, and submit. GitHub Actions runs a JSON/schema check.
10. Respond to review feedback. A maintainer may request changes, reject the submission, or add an accepted script to the public catalog.

## Required JSON fields
The form generates these fields:
- `id`: unique lowercase slug
- `title`, `creator`
- `description`: short summary
- `full_description`: details, behavior, limitations
- `category`: UI, Utilities, Movement, Admin, Building, Visuals, Educational, or Studio Tools
- `tags`: array of lowercase tags
- `version`: version string
- `date`: YYYY-MM-DD
- `views`, `trending_score`: numeric starter values (maintainers may adjust)
- `code`: Luau source as a JSON string
- `requirements`, `changelog`: arrays of strings
- `usage`: setup and usage notes

## Review checklist
- Code is original or you have permission to redistribute it.
- It is intended for your own Roblox experience, Studio tools, education, or an authorized environment.
- No exploit functionality targeting games you do not own, game disruption, credential theft, hidden data collection, or security/protection bypass.
- Explain where the code runs (Script, LocalScript, ModuleScript, or Studio plugin) and list dependencies.
- Include sensible validation and server-side permission checks for security-sensitive game features.
- Test the code and describe known limitations.
- Do not include secrets, API keys, personal data, or obfuscated payloads.
- Keep one script per JSON file and use a unique ID/filename.

## Why a PR?
RBXSource is a static GitHub Pages site. The form cannot safely authenticate as a contributor or write to the repository from the browser. A pull request lets GitHub identify the contributor, run automated checks, and let a maintainer review code before publishing.
