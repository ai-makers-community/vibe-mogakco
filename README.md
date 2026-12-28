# 바이브 모각코 (vibe-mogakco)

대학생과 취업 준비생이 AI 코딩 도구로 자기 프로젝트를 만드는 온라인 모각코(모여서 각자 코딩) 프로그램입니다. [AMC(AI Makers Community)](https://github.com/ai-makers-community/community)가 운영합니다. IT 업종 취업이나 창업을 준비하는 대학생과 취업 준비생이 대상이며, 학교와 전공은 제한하지 않습니다.

"바이브 코딩"은 만들고 싶은 것을 자연어로 설명하고 AI 코딩 도구가 만든 코드를 검토하고 고쳐 가며 개발하는 방식을 뜻합니다.

소개와 지원 안내: [https://ai-makers-community.github.io/vibe-mogakco/](https://ai-makers-community.github.io/vibe-mogakco/)

이 저장소는 프로그램의 운영 규칙, 모집 안내, 세션 진행 방법, 참가자의 작업 기록을 공개로 관리합니다.

## 한눈에 보기

| 항목 | 내용 | 상태 |
|---|---|---|
| 대상 | IT 업종 취업·창업을 준비하는 대학생과 취업 준비생. 자격은 엄격히 심사하지 않음 | 확정 |
| 방식 | Google Meet 온라인 모각코, 프로젝트 주제는 참가자가 자유롭게 정함 | 확정 |
| 세션 | 화·목·토 20:00-22:00에 열고, 참가자는 그중 주 2회 이상 참석 | 확정 |
| 기간 | 2026 겨울방학 한 기수, 약 8주 | 확정 |
| 모집 | 2026-12-26(토) 23:59 지원 마감, 2026-12-27(일) 결과 안내 | 확정 |
| 오리엔테이션 | 2026-12-28(월) 20:00 | 목표 |
| 멘토 | 현업 종사자가 세션마다 1명 이상 참가 | 확정 |
| 비용 | 참가비 없음. AI 코딩 도구는 참가자가 고르고 비용도 참가자가 부담 | 확정 |
| 수료 | 필수 출석 16회 중 12회 이상 출석하고 최종 발표 | 확정 |
| 선발 | 지원서 접수 후 정원 내 선발. 정원은 지원 현황을 보고 결정 | 정원 미정 |

상태의 뜻은 다음과 같습니다. "확정"은 운영 책임자가 2026-12-19와 2026-12-20에 결정한 사항입니다. "목표"는 그 날짜를 목표로 준비 중이라는 뜻입니다. "미정"은 아직 결정하지 않은 사항이며 [미정 사항](docs/open-items.md)에 모아 두었습니다.

## 세션 하나는 이렇게 진행합니다

1. 20:00-20:10 계획 공유: 소그룹으로 나뉘어 오늘 끝낼 작업을 한 사람씩 말합니다.
2. 20:10-21:50 각자 작업: 각자 프로젝트를 진행합니다. 막히면 멘토에게 질문합니다.
3. 21:50-22:00 결과 공유와 피드백: 한 일과 후기를 공유하고 멘토와 동료의 피드백을 받습니다.

자세한 순서는 [세션 진행 안내](docs/session-guide.md)에 있습니다.

## 발표 자료

[기수별 발표 자료](https://ai-makers-community.github.io/vibe-mogakco/slides/)에서 슬라이드와 PDF를 볼 수 있습니다.

새 자료는 `cohorts/<기수>/<자료명>.md`에 Marp로 작성합니다. 저장소 루트에서 Marp CLI로 `sh scripts/render_slides.sh 2026-winter orientation`처럼 실행하고, `site/slides/index.html`에 링크를 추가합니다. 원본과 생성한 파일을 함께 PR에 포함합니다.

## 문서

- [운영 계획](docs/program.md): 목적, 대상, 일정, 출석과 수료 기준
- [모집 안내와 지원서](docs/recruitment.md): 모집 공고 초안, 지원서 문항, 선발 기준
- [참가자 안내](docs/participant-guide.md): 준비물, 프로젝트 정하기, 작업 기록 방법
- [세션 진행 안내](docs/session-guide.md): 2시간 세션의 순서와 진행자 역할
- [멘토 안내](docs/mentor-guide.md): 멘토의 역할, 당번, 피드백 방법
- [개인정보와 공개 범위](docs/privacy.md): 무엇을 공개하고 무엇을 공개하지 않는가
- [2026 겨울 기수 일정](cohorts/2026-winter/README.md)
- [행동강령](CODE_OF_CONDUCT.md)
- 결정 기록: [DR-0001 운영 방식](decisions/DR-0001-program-design.md), [DR-0002 지원 접수](decisions/DR-0002-application-intake.md)
- [미정 사항](docs/open-items.md)

## 참가 신청

2026 겨울 기수 지원은 2026-12-26(토) 23:59에 마감되었습니다.

- [지원서 작성하기 (Google Forms)](https://docs.google.com/forms/d/e/1FAIpQLSfNmLLdZTxF2zQ8SC7frGcAGvfwXH46T8RoF6H27-bTjMqvZA/viewform)
- [소개와 지원 안내 페이지](https://ai-makers-community.github.io/vibe-mogakco/)

 단톡방 초대 링크는 이 저장소에 올리지 않으며, 선발된 참가자에게 개별로 알립니다.

## 멘토 당번 신청

GitHub에 로그인한 후 [멘토 당번 신청 이슈](https://github.com/ai-makers-community/vibe-mogakco/issues/6)에 가능한 날짜를 댓글로 적어 주세요. 공개 당번표에 자동으로 반영됩니다.

## 질문

공개해도 되는 질문은 [Discussions](../../discussions)에 남겨 주세요. 이름, 연락처, 신고 내용 같은 개인정보는 Discussions와 Issues에 쓰지 마세요.
