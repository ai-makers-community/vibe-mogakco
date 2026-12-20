# AGENTS.md — vibe-mogakco 작업 지침

이 저장소는 대학생과 취업 준비생 대상 온라인 모각코 프로그램 "바이브 모각코"의 공개 운영 문서를 관리한다. 코드 프로젝트가 아니라 문서 저장소다. 운영 주체는 AMC(AI Makers Community)이며, AMC의 공통 규칙은 형제 저장소 `../community`에 있다.

## 변경 전에 읽을 문서

- `README.md`: 프로그램 요약과 문서 목록
- `decisions/`: 운영 책임자가 확정한 결정 (DR-0001 운영 방식, DR-0002 지원 접수)
- `docs/open-items.md`: 아직 결정하지 않은 사항
- `docs/privacy.md`: 이 저장소에 올리면 안 되는 정보

## 반드시 지킬 규칙

1. 이 저장소는 공개 저장소다. 참가자와 지원자의 실명 명단, 이메일, 전화번호, 학교, 출석 기록, 단톡방 초대 링크, Meet 링크, 대화 원문, 비밀값을 파일, 커밋 메시지, Issue, Discussion에 넣지 않는다.
2. 확정된 결정과 제안을 구분한다. 운영 책임자가 결정하지 않은 내용은 "초안" 또는 "미정"으로 표시한다. 날짜, 정원, 담당자, 연락처를 임의로 만들어 확정된 것처럼 쓰지 않는다.
3. 운영 책임자가 새로 결정한 사항은 해당 문서를 고치고, `docs/open-items.md`에서 그 항목을 지우고, `decisions/`에 기록한다.
4. 같은 규칙을 여러 문서에 반복해서 쓰지 않는다. 출석과 수료 기준의 정본은 `docs/program.md`, 날짜의 정본은 `cohorts/<기수>/README.md`다. 다른 문서는 정본을 링크한다.
5. 커밋의 작성자와 committer 이메일은 GitHub noreply 주소를 쓴다. 문서 검사가 전체 이력의 이메일을 확인한다.
6. `scripts/create_application_form.gs`의 `CONTACT_EMAIL`에는 자리표시자만 커밋한다. 문의 이메일 주소는 폼에만 적는다.
7. 마크다운 본문에 물결표를 쓰지 않는다. 범위는 `20:00-22:00`처럼 붙임표로 쓴다.

## 소개 페이지

`site/index.html`은 GitHub Pages로 게시하는 소개와 지원 안내 페이지다. `main`에 병합하면 `.github/workflows/pages.yml`이 `site/` 폴더를 배포한다. 페이지에 적는 대상, 일정, 수료 기준은 `docs/program.md`와 `cohorts/<기수>/README.md`의 값과 같아야 하므로, 그 문서를 고치면 페이지도 함께 고친다. 페이지는 외부 글꼴, 스크립트, 추적 도구를 불러오지 않는다. 디자인은 AMC 홈페이지(`../website`)의 색상을 따른다.

링크 미리보기 이미지는 `site/assets/og.jpg`(1200×630)다. 배경 일러스트 `site/assets/og-illustration.png`는 Codex의 ImageGen으로 만들었고 글자가 없다. 제목 글자는 `scripts/og-template.html`을 Chrome 헤드리스 모드로 1200×630 크기로 캡처해 합성한다. 문구를 바꾸려면 이 템플릿을 고쳐 다시 캡처한다.

## 검사

변경 후 다음 명령을 실행한다. 로컬 링크, 금지된 형식(오픈채팅 링크, 토큰), 커밋 이메일을 검사한다. 이 검사는 실명이나 출석 정보를 찾지 못하므로 사람의 확인을 대신하지 않는다.

```bash
python3 scripts/check_public.py
```

## 변경 절차

문서 변경은 브랜치와 Pull Request로 한다. PR 본문은 `.github/pull_request_template.md`를 따른다.
