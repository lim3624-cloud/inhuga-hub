/* ==========================================================================
   임채호 행정사 사무소 — 유료 자료 연결 설정 (PAYMENT_LINKS)
   --------------------------------------------------------------------------
   ▣ 링크를 바꿀 때는 이 파일의 PAYMENT_LINKS 값만 고치면 됩니다.
     · 이 파일 하나로 index / relief / pay / text 네 페이지의 버튼이 모두 바뀝니다.
     · products 의 url 이 "" 이면 그 상품은 "판매 준비 중"으로 표시되고,
       채널 안내(포스타입·리틀리) 버튼으로 대체됩니다.
     · url 을 채운 뒤 브라우저를 새로 고치면 해당 버튼이 바로 살아납니다.
   ▣ 2026-12-04 포스타입 판매분(각 15,000P, PDF 24쪽)을 실제 구매 URL로 연결하고,
     리틀리 공개 페이지(https://litt.ly/lim3624)를 판매 채널로 함께 안내합니다.
     · 비자·출입국 대행 서비스는 출입국 대행기관 등록 전이라 싣지 않습니다.
   ▣ 상품을 새로 넣으려면 products 에 항목을 추가하고,
     CATALOG 에 이름·설명을 넣은 뒤, PAGE_OFFERS 의 원하는 페이지 목록에 키를 넣으세요.
   ========================================================================== */
(function () {
  'use strict';

  /* ======================================================================
     1. 링크 설정 — 여기만 수정
     ====================================================================== */
  var PAYMENT_LINKS = {
    /* 판매 채널 (상품 링크가 비어 있을 때 안내용으로 쓰입니다) */
    channels: {
      kmong: 'https://kmong.com/gig/870758',
      postype: 'https://www.postype.com/@chaeho-admin',
      littly: 'https://litt.ly/lim3624'
    },

    /* 개별 상품 링크 — 포스타입 실제 구매 URL */
    products: {
      /* 크몽 — 창업 인허가 서류 작성 패키지 */
      kmongPermit: 'https://kmong.com/gig/870758',
      /* 포스타입 01권 — 과태료 의견진술서·이의제기서 */
      postypeFine: 'https://www.postype.com/@chaeho-admin/post/23778231',
      /* 포스타입 02권 — 행정심판·이의신청 */
      postypeAppeal: 'https://www.postype.com/@chaeho-admin/post/23778305',
      /* 포스타입 03권 — 정보공개청구 */
      postypeInfo: 'https://www.postype.com/@chaeho-admin/post/23778326',
      /* 포스타입 04권 — 생활인허가(미용업·숙박업) */
      postypeLiving: 'https://www.postype.com/@chaeho-admin/post/23778357',
      /* 포스타입 05권 — 영업정지 사전통지서·의견제출서 */
      postypeDisposition: 'https://www.postype.com/@chaeho-admin/post/23778391',
      /* 포스타입 06권 — 일반음식점·카페 영업신고 */
      postypeFood: 'https://www.postype.com/@chaeho-admin/post/23778429',
      /* 포스타입 07권 — 내용증명·이행최고서 자가작성 */
      postypeNotice: 'https://www.postype.com/@chaeho-admin/post/23778508',
      /* 포스타입 08권 — 온라인 창업 인허가 */
      postypeOnline: 'https://www.postype.com/@chaeho-admin/post/23778693',
      /* 포스타입 09권 — 학원·교습소·독서실 */
      postypeAcademy: 'https://www.postype.com/@chaeho-admin/post/23778739',
      /* 일용직 정산 서식 — 자료 발행 시 링크 입력 */
      payForms: ''
    }
  };

  var POSTYPE_META = 'PDF 24쪽 · 15,000원 · 포스타입에서 구매';
  var POSTYPE_TAG = '포스타입';

  /* ======================================================================
     2. 상품 정보 (이름·설명·가격 표기)
     ====================================================================== */
  var CATALOG = {
    kmongPermit: {
      channel: 'kmong',
      tag: '크몽',
      name: '인허가 서류 작성 패키지',
      desc: '영업신고서와 시설·설비 개요서 등 인허가 서류 작성을 크몽에서 진행합니다. 자가진단 결과를 그대로 전달하면 무엇이 빠졌는지부터 확인합니다.',
      meta: '126,000원부터 · 3일 이내 완료',
      points: [
        '업종별 영업신고서·시설설비 개요서 작성',
        '건축물대장·임대차계약서 등 첨부서류 점검',
        '진행 상황을 크몽 메시지로 안내'
      ],
      note: '실제 금액과 업무 범위는 크몽 상품 페이지에서 확인하세요.',
      cta: '크몽에서 보기'
    },
    postypeFood: {
      channel: 'postype',
      tag: POSTYPE_TAG,
      name: '일반음식점·카페 영업신고 자가접수 세트',
      desc: '일반음식점·휴게음식점 영업신고를 직접 할 때 필요한 서식과 작성 예시를 묶은 자료입니다. 신고서 기재 항목과 첨부서류를 순서대로 확인할 수 있습니다.',
      meta: POSTYPE_META,
      points: [
        '영업신고서 작성 예시와 기재 요령',
        '시설·설비 개요서 작성 예시',
        '첨부서류 점검 목록'
      ],
      note: '자가진단 결과로 업종·면적을 먼저 확인하시면 더 빠릅니다.',
      cta: '포스타입에서 보기'
    },
    postypeLiving: {
      channel: 'postype',
      tag: POSTYPE_TAG,
      name: '생활인허가(미용업·숙박업) 자가접수 세트',
      desc: '미용업·숙박업 신고를 직접 준비할 때 보는 자료입니다. 신고서와 시설 기준 확인 항목, 첨부서류를 정리했습니다.',
      meta: POSTYPE_META,
      points: [
        '미용업·숙박업 신고서 예시',
        '시설 기준 확인 항목',
        '첨부서류·현장 확인 준비'
      ],
      note: '',
      cta: '포스타입에서 보기'
    },
    postypeAcademy: {
      channel: 'postype',
      tag: POSTYPE_TAG,
      name: '학원·교습소·독서실 설립·신고 자가접수 세트',
      desc: '학원·교습소·독서실 설립 절차와 신고 서식을 정리한 자료입니다. 시설 기준과 첨부서류를 직접 확인하며 준비할 수 있습니다.',
      meta: POSTYPE_META,
      points: [
        '설립 절차와 신고 시기',
        '시설 기준·교습소 요건 확인',
        '신고서·첨부서류 예시'
      ],
      note: '',
      cta: '포스타입에서 보기'
    },
    postypeOnline: {
      channel: 'postype',
      tag: POSTYPE_TAG,
      name: '온라인 창업 인허가 자가접수 세트',
      desc: '통신판매업 신고 등 온라인으로 시작하는 창업에 필요한 인허가와 서식을 정리한 자료입니다.',
      meta: POSTYPE_META,
      points: [
        '통신판매업 신고 서식 예시',
        '사업자등록과 인허가 순서',
        '첨부서류·사업장 기준 확인'
      ],
      note: '',
      cta: '포스타입에서 보기'
    },
    postypeFine: {
      channel: 'postype',
      tag: POSTYPE_TAG,
      name: '과태료 의견진술서·이의제기서 자가접수 세트',
      desc: '과태료 사전통지서를 받은 뒤 의견제출, 감경 납부, 60일 이내 이의제기까지 무엇을 어떤 순서로 하는지 정리한 PDF 24쪽 자료입니다.',
      meta: POSTYPE_META,
      points: [
        '사전통지 단계 의견제출서 작성 예시',
        '감경 납부와 이의제기 중 선택 기준',
        '실제 서식 예시와 사례 정리'
      ],
      note: '② 행정처분 대응 진단기로 기한을 먼저 확인한 뒤 함께 보시면 좋습니다.',
      cta: '포스타입에서 보기'
    },
    postypeDisposition: {
      channel: 'postype',
      tag: POSTYPE_TAG,
      name: '영업정지 사전통지서·의견제출서 자가접수 세트',
      desc: '영업정지 사전통지서를 받았을 때 의견제출서를 어떤 항목으로 쓰는지, 언제까지 어디에 내는지 정리한 자료입니다.',
      meta: POSTYPE_META,
      points: [
        '의견제출서 작성 예시',
        '제출 기한과 접수 방법',
        '감경·구제 절차로 이어지는 순서'
      ],
      note: '처분 단계는 ② 행정처분 대응 진단기에서 먼저 확인하세요.',
      cta: '포스타입에서 보기'
    },
    postypeAppeal: {
      channel: 'postype',
      tag: POSTYPE_TAG,
      name: '행정심판·이의신청 자가접수 세트',
      desc: '행정처분에 이의가 있을 때 행정심판과 이의신청 중 무엇을 고를지, 청구서에 무엇을 적는지 정리한 자료입니다.',
      meta: POSTYPE_META,
      points: [
        '행정심판·이의신청 선택 기준',
        '청구서·이유서 작성 예시',
        '청구 기한과 제출처'
      ],
      note: '',
      cta: '포스타입에서 보기'
    },
    postypeInfo: {
      channel: 'postype',
      tag: POSTYPE_TAG,
      name: '정보공개청구 자가접수 세트',
      desc: '기관이 가진 자료를 정보공개청구로 직접 요청할 때 쓰는 청구서와 작성 예시를 정리했습니다.',
      meta: POSTYPE_META,
      points: [
        '정보공개청구서 작성 예시',
        '공개·비공개 판단 기준',
        '이의신청으로 이어지는 절차'
      ],
      note: '',
      cta: '포스타입에서 보기'
    },
    postypeNotice: {
      channel: 'postype',
      tag: POSTYPE_TAG,
      name: '내용증명·이행최고서 자가작성 세트',
      desc: '내용증명과 이행최고서를 직접 작성할 때 참고하는 문장 예시와 발송 절차를 정리한 자료입니다. 작성과 발송은 본인이 합니다.',
      meta: POSTYPE_META,
      points: [
        '상황별 문장 예시',
        '우체국 내용증명 발송 절차',
        '보내기 전 점검 목록'
      ],
      note: '',
      cta: '포스타입에서 보기'
    },
    payForms: {
      channel: 'postype',
      tag: '자료실',
      name: '일용직 정산 서식 모음',
      desc: '출역 기록과 임금명세서 서식을 정리한 자료입니다. 발행 준비 중이며, 올라오면 이 자리에서 바로 열립니다.',
      meta: '발행 준비 중',
      points: [
        '일별 출역·공수 기록 서식',
        '임금명세서 기재 항목 정리',
        '정산 결과 붙여넣기용 문구'
      ],
      note: '',
      cta: '자료 보기'
    }
  };

  /* ======================================================================
     3. 페이지별 구성
     ====================================================================== */
  var PAGE_OFFERS = {
    startup: {
      eyebrow: '유료 자료 · 포스타입',
      title: '진단 결과를 실제 서류로 옮길 때',
      lead: '자가진단은 준비 방향을 잡아 주는 무료 도구입니다. 업종별 자가접수 PDF 세트로 서류를 직접 준비하거나, 작성을 맡기시려면 크몽 상품으로 이어서 진행할 수 있습니다.',
      items: ['postypeFood', 'postypeLiving', 'postypeAcademy', 'postypeOnline', 'kmongPermit']
    },
    relief: {
      eyebrow: '유료 자료 · 포스타입',
      title: '기한을 확인했다면, 남은 것은 서류 문장',
      lead: '의견제출서·이의제기서를 직접 쓰실 때 참고할 수 있는 실무 자료를 포스타입에 정리해 두었습니다.',
      items: ['postypeFine', 'postypeDisposition', 'postypeAppeal']
    },
    pay: {
      eyebrow: '자료실',
      title: '정산 서식과 안내 자료',
      lead: '계산은 이 화면에서 무료로 끝낼 수 있습니다. 출역 기록·임금명세서 서식은 자료실에 순차적으로 올리고 있습니다.',
      items: ['payForms']
    },
    text: {
      eyebrow: '유료 자료 · 포스타입',
      title: '서식 예시가 필요할 때',
      lead: '글자수만 맞추면 되는 일이 아니라, 어떤 문장으로 써야 하는지가 어려운 경우가 많습니다. 실제 서식 예시를 정리한 자료를 함께 두었습니다.',
      items: ['postypeNotice', 'postypeFine']
    }
  };

  var CHANNEL_LABEL = { kmong: '크몽', postype: '포스타입', littly: '리틀리' };

  /* ======================================================================
     4. 렌더
     ====================================================================== */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function safeUrl(u) {
    return typeof u === 'string' && /^https?:\/\//i.test(u) ? u : '';
  }

  function channelLinks(exceptKey) {
    var out = [];
    Object.keys(PAYMENT_LINKS.channels).forEach(function (k) {
      var url = safeUrl(PAYMENT_LINKS.channels[k]);
      if (!url || k === exceptKey) return;
      out.push('<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(CHANNEL_LABEL[k]) + '</a>');
    });
    return out.join(' · ');
  }

  function card(key) {
    var item = CATALOG[key];
    if (!item) return '';
    var url = safeUrl(PAYMENT_LINKS.products[key]);
    var html = '';
    html += '<article class="offer-card">';
    html += '<p class="offer-tag">' + esc(item.tag) + '</p>';
    html += '<h3>' + esc(item.name) + '</h3>';
    html += '<p class="offer-desc">' + esc(item.desc) + '</p>';
    html += '<p class="offer-meta">' + esc(item.meta) + '</p>';
    if (item.points && item.points.length) {
      html += '<ul class="offer-points">';
      for (var i = 0; i < item.points.length; i++) html += '<li>' + esc(item.points[i]) + '</li>';
      html += '</ul>';
    }
    html += '<div class="offer-actions">';
    if (url) {
      html += '<a class="btn btn-primary btn-block" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
        esc(item.cta) + '</a>';
    } else {
      html += '<span class="btn btn-outline btn-block is-disabled" aria-disabled="true">판매 준비 중</span>';
    }
    html += '</div>';
    if (url) {
      if (item.note) html += '<p class="offer-note">' + esc(item.note) + '</p>';
    } else {
      var others = channelLinks('');
      html += '<p class="offer-note">등록되면 이 자리에서 바로 열립니다.' +
        (others ? ' 새 소식은 ' + others + ' 채널에서 확인하실 수 있습니다.' : '') + '</p>';
    }
    html += '</article>';
    return html;
  }

  function render(root, key) {
    var conf = PAGE_OFFERS[key];
    if (!conf) return;
    var html = '';
    html += '<div class="offer-head">';
    html += '<p class="eyebrow">' + esc(conf.eyebrow) + '</p>';
    html += '<h2 id="offer-title">' + esc(conf.title) + '</h2>';
    html += '<p class="lead">' + esc(conf.lead) + '</p>';
    html += '</div>';
    html += '<div class="offer-grid">';
    for (var i = 0; i < conf.items.length; i++) html += card(conf.items[i]);
    html += '</div>';
    var allChannels = channelLinks('');
    if (allChannels) {
      html += '<p class="offer-channels"><span>판매 채널</span>' + allChannels + '</p>';
    }
    html += '<p class="offer-disclaimer">결제와 환불은 각 판매 채널(크몽·포스타입·리틀리)의 정책을 따릅니다. ' +
      '자료는 일반 정보이며 법률·세무 자문이 아닙니다. 실제 인허가 가능 여부와 구비서류는 관할 기관의 확인이 필요합니다.</p>';
    root.innerHTML = html;
  }

  function init() {
    var roots = document.querySelectorAll('[data-offer]');
    for (var i = 0; i < roots.length; i++) {
      render(roots[i], roots[i].getAttribute('data-offer'));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
