/**
 * 바이브 모각코 지원서 Google Forms를 만드는 Apps Script.
 *
 * 사용 방법
 * 1. https://script.google.com 에서 새 프로젝트를 만든다.
 * 2. 이 파일의 내용을 붙여 넣고, 아래 "설정" 값을 확인한다.
 * 3. createApplicationForm 함수를 실행하고 권한 요청을 승인한다.
 * 4. 실행 로그에 나온 편집 주소로 들어가 문항과 응답 받기 상태를 확인한 뒤 공유한다.
 *
 * 문항의 정본은 docs/recruitment.md 이다. 문항을 바꾸면 두 파일을 함께 고친다.
 * CONTACT_EMAIL 의 실제 값은 이 공개 저장소에 커밋하지 않는다.
 */

// ---- 설정 ----
const COHORT = '2026 겨울 기수';
const CONTACT_EMAIL = 'CONTACT_EMAIL_HERE'; // 삭제 요청과 문의를 받을 주소. 폼에 공개된다.
const DEADLINE = '2026-12-26(토) 23:59'; // 초안. 확정한 값으로 바꾼다.
const RESULT_DATE = '2026-12-27(일)'; // 초안. 확정한 값으로 바꾼다.
const ORIENTATION = '2026-12-28(월) 20:00';
const COHORT_END = '2027-02-20'; // 초안. 데모데이 예정일.
const REPO_URL = 'https://github.com/ai-makers-community/vibe-mogakco';

function createApplicationForm() {
  if (CONTACT_EMAIL.indexOf('@') === -1) {
    throw new Error('CONTACT_EMAIL 에 문의 이메일 주소를 넣은 뒤 다시 실행하세요.');
  }

  const title = '바이브 모각코 ' + COHORT + ' 지원서';
  const form = FormApp.create(title);

  form.setDescription([
    'AI 코딩 도구로 자기 프로젝트를 만드는 온라인 모각코(모여서 각자 코딩)입니다.',
    'IT 업종 취업이나 창업을 준비하는 대학생과 취업 준비생이 대상입니다. 학교와 전공은 제한하지 않습니다.',
    '',
    '■ 방식: Google Meet 온라인. 화·목·토 20:00-22:00 중 주 2회 이상 참석',
    '■ 기간: 오리엔테이션 ' + ORIENTATION + ', 이후 약 8주',
    '■ 비용: 참가비 없음. AI 코딩 도구 비용은 본인 부담',
    '■ 수료: 필수 출석 16회 중 12회 이상 출석 + 마지막 주 온라인 데모데이 발표',
    '■ 지원 마감: ' + DEADLINE,
    '■ 결과 안내: ' + RESULT_DATE + ', 지원서에 적은 이메일로 안내',
    '■ 자세한 안내: ' + REPO_URL,
    '',
    '운영: AMC (AI Makers Community)',
  ].join('\n'));

  form.setCollectEmail(false);
  form.setAllowResponseEdits(true);
  form.setShowLinkToRespondAgain(false);
  form.setProgressBar(true);
  form.setConfirmationMessage(
    '지원해 주셔서 감사합니다. 선발 결과는 ' + RESULT_DATE + '에 지원서에 적은 이메일로 알려 드립니다. ' +
    '지원 내용의 수정이나 삭제를 원하면 ' + CONTACT_EMAIL + ' 로 알려 주세요.'
  );

  // ---- 1쪽: 개인정보 안내와 동의 ----
  form.addSectionHeaderItem()
    .setTitle('개인정보 수집·이용 안내')
    .setHelpText([
      '1. 수집 목적: 바이브 모각코 ' + COHORT + '의 참가자 선발, 선발 결과 안내, 프로그램 운영(소그룹 구성, 출석 확인)',
      '2. 수집 항목: 이름, 이메일, 소속(학교·학년 또는 취업 준비 여부), GitHub 계정 이름, 지원서에 적은 내용',
      '3. 보유 기간: 선발되지 않은 지원자는 결과 안내 후 30일 이내에 삭제합니다. ' +
        '참가자는 기수 종료(' + COHORT_END + ' 예정) 후 30일 이내에 삭제합니다.',
      '4. 열람하는 사람: 운영진과 멘토 중 선발과 운영을 맡은 사람',
      '5. 동의를 거부할 수 있으며, 거부하면 지원할 수 없습니다.',
      '6. 삭제 요청과 문의: ' + CONTACT_EMAIL,
    ].join('\n'));

  form.addCheckboxItem()
    .setTitle('개인정보 수집·이용에 동의합니까?')
    .setChoiceValues(['위 내용을 읽었고 동의합니다'])
    .setRequired(true);

  form.addSectionHeaderItem()
    .setTitle('작업 기록 공개 안내')
    .setHelpText(
      '참가자가 세션마다 쓰는 작업 계획과 결과는 공개 GitHub 저장소의 Discussions에 ' +
      '본인의 GitHub 계정 이름으로 게시됩니다. 지원서에 적은 이름, 이메일, 소속은 공개하지 않습니다. ' +
      '실명 공개를 원하지 않으면 실명이 드러나지 않는 GitHub 계정을 쓸 수 있습니다.'
    );

  form.addCheckboxItem()
    .setTitle('작업 기록이 공개된다는 점을 확인했습니까?')
    .setChoiceValues(['확인했습니다'])
    .setRequired(true);

  // ---- 2쪽: 지원자 정보 ----
  form.addPageBreakItem().setTitle('지원자 정보');

  form.addTextItem().setTitle('이름').setRequired(true);

  form.addTextItem()
    .setTitle('이메일')
    .setHelpText('선발 결과를 이 주소로 알려 드립니다.')
    .setValidation(
      FormApp.createTextValidation()
        .setHelpText('이메일 주소 형식으로 적어 주세요.')
        .requireTextIsEmail()
        .build()
    )
    .setRequired(true);

  form.addTextItem()
    .setTitle('소속')
    .setHelpText('학교와 학년을 적어 주세요. 졸업했거나 취업 준비 중이면 "취업 준비 중"이라고 적어 주세요. 참고용이며 자격 심사에 쓰지 않습니다.')
    .setRequired(true);

  form.addTextItem()
    .setTitle('GitHub 계정 이름')
    .setHelpText('예: octocat. 계정이 없으면 github.com 에서 만든 뒤 적어 주세요. 작업 기록과 출석 확인에 씁니다.')
    .setRequired(true);

  // ---- 3쪽: 프로젝트와 참여 ----
  form.addPageBreakItem().setTitle('프로젝트와 참여');

  form.addParagraphTextItem()
    .setTitle('만들고 싶은 프로젝트')
    .setHelpText('3-5문장으로 적어 주세요. 주제는 자유이며 주제의 우열은 평가하지 않습니다. 기수 중에 바꿀 수 있습니다.')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('이 프로젝트로 얻으려는 것')
    .setChoiceValues(['취업 포트폴리오', '창업 준비', '학습'])
    .showOtherOption(true)
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('개발 경험')
    .setHelpText('소그룹 구성과 멘토 준비에 참고합니다. 선발 점수에 넣지 않습니다.')
    .setChoiceValues([
      '처음이다',
      '수업이나 독학으로 조금 해 봤다',
      '혼자 프로젝트를 만들어 봤다',
      '팀 프로젝트나 인턴 경험이 있다',
    ])
    .setRequired(true);

  form.addTextItem()
    .setTitle('쓸 예정인 AI 코딩 도구')
    .setHelpText('아직 정하지 않았으면 "미정"이라고 적어 주세요. 도구는 자유이며 비용은 본인 부담입니다.')
    .setRequired(false);

  form.addCheckboxItem()
    .setTitle('참석 가능한 요일 (20:00-22:00)')
    .setHelpText('주 2회 이상 참석해야 하므로 2개 이상 골라 주세요.')
    .setChoiceValues(['화요일', '목요일', '토요일'])
    .setValidation(
      FormApp.createCheckboxValidation()
        .setHelpText('2개 이상 골라 주세요.')
        .requireSelectAtLeast(2)
        .build()
    )
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('8주 동안 주 2회 참석할 수 있습니까?')
    .setChoiceValues(['예', '일부 기간은 어렵다 (아래 칸에 설명)'])
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('운영진에게 미리 알리고 싶은 것')
    .setHelpText('일정 제약 등. 없으면 비워 두세요.')
    .setRequired(false);

  // ---- 응답 시트 ----
  const sheet = SpreadsheetApp.create(title + ' (응답)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  Logger.log('편집 주소: ' + form.getEditUrl());
  Logger.log('응답 주소: ' + form.getPublishedUrl());
  Logger.log('응답 시트: ' + sheet.getUrl());
}
