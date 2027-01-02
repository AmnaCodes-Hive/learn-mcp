# Check of step-01-hello-world before commit

Checked on 2027-01-02 with the work-checker skill. Pass and fail come from the code's report, [`step-check.md`](step-check.md) (no AI in it, saved unedited). The leads in part 2 are Claude's reading: check each quote yourself before you act on it.

**Where it ran:** a project thread, without `--run`. On this Windows PC the checker can't start npm, so `npm run typecheck` and `npm test` were run directly: both passed.

## 1. What the code found

3 exceptions (the Route line was fixed after the first check):

- [ ] **"NOTES.md: no `Practice:` line: step 22's scorer reads it (not graded)"**. The line is empty until the practice questions are answered (`NOTES.md`, Practice).
- [ ] **"Git: no package-lock.json committed: pin versions"**. Likely only because nothing is committed yet: the file is in the folder; check that it is ticked in GitHub Desktop.
- [ ] **"The live server (--live): it answered HTTP 403"**. Likely a false alarm: "Error 1010" is Cloudflare refusing the checker's Python program, not the server failing. The same request sent with curl got HTTP 200 and listed `greet` and `get_time`.

## 2. Claude's review: leads to check yourself

- [ ] **Code in the step folder and pushed.** Evidence found for the folder; not committed yet.
- [ ] **No secrets.** Evidence found: the code's report found none.
- [ ] **Deployed, and the URL works.** Evidence found: the curl call above.
- [ ] **Works in Claude.** Evidence found: `claude.png` shows "used Stockroom step 01".
- [ ] **Works in ChatGPT.** Evidence found: `chatgpt.png` shows "Tool executed successfully".
- [ ] **NOTES.md starts with the live URL.** Evidence found: line 3.
- [ ] **Reflection.** Three lines are there. "hard part was understanding, about client, host, server, tool calling" says what was hard, but not how you got past it.
- [ ] **Tag and form.** Not done yet.

Other leads:

- [ ] **Leftover placeholder.** Quote: "<write here>" (`NOTES.md`, My decisions).
- [ ] **The reason for the decision.** Quote: "because it shows my email so it would be reliable" (`NOTES.md`, My decisions). Question: does a name in the URL make a server reliable, or is there another reason you kept it?

## 3. Not checked

The checker's own self-test crashes on this PC because of a Windows text-encoding problem. On a temporary copy with that problem fixed, 37 of its 38 tests passed; the one that failed is the `--run` typecheck test, because Windows can't start `npm` the way the script calls it.

## 4. Your decisions

- [ ] Your reason for keeping the URL name (`NOTES.md`).
