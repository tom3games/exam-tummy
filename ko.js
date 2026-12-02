// 韓国語（2026-12-02）。日本語の文から訳す。注意事項・採点は丁寧な文体、吹き出しは短く。
;(function () {
  const D = window.ET_DATA
  D.T.ko = {
    title: '시험 중에 배가 울려', sub: 'TUMMY RUMBLE EXAM',
    coverHd: '문제 책자', coverNo: '수험번호 0721',
    note1: '배가 울려도 시험은 멈추지 않는다', note2: '울리기 전에 몸이 알려 준다',
    start: '시작', how: '게임 방법', back: '돌아가기', loading: '연필을 깎는 중',
    howT: '주의 사항',
    h1: '배가 빛나면 바깥에서 <b>링</b>이 줄어든다. 링이 표시에 겹치는 순간 울린다. 도중에 사라지면 울리지 않는다',
    h2: '빛의 색이 크기. <i class="c1">노랑</i>은 헛기침, <i class="c2">주황</i>은 의자, <i class="c3">빨강</i>은 펜 떨어뜨리기',
    h3: '크기가 맞지 않으면 들킨다. 너무 큰 소리도 모두가 이쪽을 본다',
    h4: '공사·재채기·종소리가 나는 동안은 아무것도 안 해도 된다',
    h5: '울리지 않는 동안은 <b>답안지를 탭</b>해서 푼다. 기침은 조금 쉬면 돌아온다. 의자는 고쳐 앉고, 펜은 줍는다. 같은 것만 쓰면 감독관이 의심한다',
    bCough: '헛기침', bChair: '의자 끼익', bPen: '펜 툭',
    sz1: '소', sz2: '중', sz3: '대',
    tut1: '링이 줄어든다', tut2: '겹치면 같은 색', tut5: '답안지를 탭해서 푼다', bSit: '고쳐 앉기', bPick: '줍기', sFidget: '…산만한데', sAgain: '…또?', tut3: '공사 소리에 숨는다', tut4: '아무것도 안 한다',
    go: '시작', stop: '그만',
    vSafe: '얼버무렸다', vExt: '묻혔다', vBust: '울렸다!', vSmall: '너무 작아!', vBig: '지나쳤어!', vMiss: '헛방', vSus: '의심받았다',
    grRumble: ['꼬르륵', '꾸르륵~', '꾸오오오옹'],
    oCough: '에헴', oChair: '끼익', oPen: '달그락', oDrill: '드르르르', oSneeze: '에취', oChime: '딩동댕동', oRoll: '데구르르', oTeacher: '꾸르륵…',
    sCold: '…감기?', sMask: '이거 써', sChairBreak: '…', sGiggle: '풋', sAll: '웅성', sProctorCough: '에헴', sTicket: '본인입니다', sCheck: '…본인?', sRoll: '3번일까',
    sEndGrand: '다시 한 번 볼게', sTeacherBig: '…선생님?',
    resHd: '채점 결과', rRumble: '울림', rSafe: '얼버무림', rBust: '들킴', rAns: '푼 문제', rUnit: '번', rQ: '문',
    again: '한 번 더', toTitle: '타이틀', save: '이미지 저장', xPost: 'X에 올리기',
    rankName: { S: '침묵의 위장', A: '뱃소리의 달인', B: '옆 사람만 아는', C: '교실 공인 배고픔', D: '꼬르륵으로 합격하는 사람', E: '교실 BGM 담당' },
    rankCmt: {
      S: '조용한 답안이었습니다', A: '거의 들리지 않았습니다', B: '앞자리까지는 들렸습니다', C: '감독관도 알고 있었습니다', D: '모두 배가 고파졌습니다', E: '시험보다 눈에 띄었습니다',
    },
    blank: '백지의 용사', blankCmt: '연필은 전날 사 두자',
    teacherRare: '감독관 배가 더 크게 울렸다',
    xText: (r) => `시험 중에 배가 ${r.rumble}번 울려서 ${r.safe}번 얼버무리고 ${r.bust}번 들켰다 “${r.rank}” #TummyRumbleExam`,
    subjects: ['수학', '영어', '국어', '세계사', '화학'],
    board: '시험 중', boardSub: '정숙',
  }
})()
