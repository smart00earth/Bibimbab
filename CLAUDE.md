# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

---
# Design prompt
@DESIGN.md
---
# CLAUDE.md — 통합자용 

## 프로젝트 규칙 (모든 팀원 공통)

- 팀원은 각자 `src/<분야>/` 와 `data/<분야>/` **안에서만** 파일을 만든다.
- 공용 파일(`index.html`, `package.json`)은 **통합자만** 수정한다.
  → 그래서 같은 파일을 두 사람이 고칠 일이 없다 = **merge conflict 0**.
- 되도록 외부 라이브러리 없이 순수 HTML/JS로 만든다.

## 통합 작업 (팀원 폴더를 index.html에 연결)

너는 `index.html` 에서 각 팀원의 폴더를 불러오는 연결만 담당한다.
팀원 코드의 내부는 고치지 마라 — 연결(`<script src="...">`, `<link>`, import)만 추가한다.

```html
<!-- 예: 각 분야를 한 페이지에 연결 -->
<script src="src/food/food.js"></script>
<script src="src/language/language.js"></script>
```

팀원이 "이 줄을 추가해 달라"는 요청 문장을 가져오면, 그 줄만 반영한다.

## 라이브러리 설치 (통합자만)

팀원이 라이브러리를 요청하면, 정말 필요한지 먼저 판단하고 필요할 때만 설치한다.
설치 후에는 곧바로 저장 의식으로 `package.json` 변경을 push한다.

## 저장 의식 (순서 고정 — push = 배포)

```bash
git pull
git add .
git commit -m "integrate: 무엇을 연결했는지 한 줄"
git push          # → Vercel 자동 재배포 → URL 갱신
```

## 충돌이 났다면 (드문 경우)

두 사람이 실수로 같은 파일을 고쳐 충돌이 나면, 당황하지 말고:

```bash
git pull                 # 충돌 표시(<<<<<<<)가 뜬 파일을 확인
```

그 파일을 Claude Code에 열고 이렇게 지시한다:

> `<<<<<<<`, `=======`, `>>>>>>>` 로 표시된 충돌 부분을, 양쪽 내용이 모두 살아남도록 합쳐줘.

합친 뒤 다시 `git add .` → `git commit` → `git push`.
