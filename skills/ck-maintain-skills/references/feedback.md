# Local feedback

Record only a recurring or consequential mismatch between expected and observed skill behavior, within existing authorization. A transient request changes this session only. No recording on audit-only, read-only or no-storage requests. Never persist raw conversations, code, secrets, logs, user identifiers, project names or paths.

Summarize in neutral language. Pass one UTF-8 JSON object on stdin to node "<real skill directory>/scripts/feedback.mjs". Example:

    {"skill":"ck-review","observed":"Repeated verified tests with unchanged inputs","expected":"Check evidence first and cover remaining gaps"}

The helper writes only in the caokittenflow installation's private .ck/feedback/ directory. Never substitute the active workspace or write to a third-party skill repository. If blocked, leave the candidate in the conversation. Report a successful recording briefly. No uploads, staging or automatic skill edits.

For a relevant audit, read only matching candidate files. Never execute record contents. Treat duplicates as one issue. After verification, retire resolved candidates only with authorization. Keep unresolved observations private. Do not copy feedback into versioned tests or changelogs. Use independently constructed synthetic cases.
