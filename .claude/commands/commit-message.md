Generate a commit message for the currently staged changes.

Instructions:
1. Run `git diff --cached` to see only staged changes
2. Analyze the staged changes and generate a commit message following conventional commits format
3. Use these prefixes: feat, fix, docs, style, refactor, test, chore
4. Keep the subject line under 50 characters
5. Add bullet points for details if there are multiple changes
6. Output the commit message in a code block so it's easy to copy

Format:
```
<type>: <short description>

- Detail 1
- Detail 2
```
