# REVIEW

Reviewed by ChatGPT (free tier) acting as reviewer only; code was not drafted by AI.

Applied after re-testing:
- CSV export now neutralises cells starting with = + - @ (spreadsheet formula injection).

Checked and rejected:
- Reviewer claimed YouTube/Facebook URLs contain Markdown link syntax. Source checked: they are plain URLs (the paste was rendered as Markdown by the chat). No change.
- Arabic transliteration wording tweaks left as is: the tool labels transliteration approximate.
