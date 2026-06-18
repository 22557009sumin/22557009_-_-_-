/**
 * Sillage Perfume Database and UI Helpers
 */

const PERFUME_DATABASE = {
  '오리엔탈': [
    { brand: 'TOM FORD', name: 'Tobacco vanille', price: '375,000원', img: 'images/tobacco_vanille.png' },
    { brand: 'CHANEL', name: 'Coco mademoiselle', price: '215,000원', img: 'images/coco_mademoiselle.png' },
    { brand: 'SERGE LUTEN', name: 'Ambre sultan', price: '210,000원', img: 'images/ambre_sultan.png' },
    { brand: 'DIPTYQUE', name: 'Eau duelle', price: '235,000원', img: 'images/eau_duelle.png' }
  ],
  '우디': [
    { brand: 'Aesop', name: 'Tacit', price: '165,000원', img: 'images/aesop_bottle.png' },
    { brand: 'Le Labo', name: 'Santal 33', price: '310,000원', img: 'images/le_labo_bottle.png' },
    { brand: 'Diptyque', name: 'Tam Dao', price: '235,000원', img: 'images/diptyque_bottle.png' },
    { brand: 'Maison Margiela', name: 'By the Fireplace', price: '185,000원', img: 'images/maison_margiela_bottle.png' }
  ],
  '구르망': [
    { brand: 'Prada', name: 'Candy', price: '155,000원', img: 'images/chanel_no5_bottle.png' },
    { brand: 'Tom Ford', name: 'Lost Cherry', price: '485,000원', img: 'images/tobacco_vanille.png' },
    { brand: 'Laura Mercier', name: 'Ambre Vanille', price: '115,000원', img: 'images/le_labo_bottle.png' },
    { brand: 'Kilian', name: 'Love, Don\'t Be Shy', price: '320,000원', img: 'images/tobacco_vanille.png' }
  ],
  '스파이시': [
    { brand: 'Aesop', name: 'Marrakech Intense', price: '165,000원', img: 'images/aesop_bottle.png' },
    { brand: 'Viktor and Rolf', name: 'Spicebomb', price: '145,000원', img: 'images/tobacco_vanille.png' },
    { brand: 'Le Labo', name: 'Poivre 23', price: '440,000원', img: 'images/le_labo_bottle.png' },
    { brand: 'Tom Ford', name: 'Noir Extreme', price: '245,000원', img: 'images/tobacco_vanille.png' }
  ],
  '파우더리': [
    { brand: 'Chanel', name: 'No.5', price: '242,000원', img: 'images/chanel_no5_bottle.png' },
    { brand: 'Lorenzo Villoresi', name: 'Teint de Neige', price: '210,000원', img: 'images/diptyque_bottle.png' },
    { brand: 'Santa Maria Novella', name: 'Melograno', price: '178,000원', img: 'images/diptyque_bottle.png' },
    { brand: 'Prada', name: 'Infusion d\'Iris', price: '165,000원', img: 'images/chanel_no5_bottle.png' }
  ],
  '플로럴': [
    { brand: 'Diptyque', name: 'Eau Rose', price: '235,000원', img: 'images/diptyque_bottle.png' },
    { brand: 'Jo Malone', name: 'Peony and Blush Suede', price: '220,000원', img: 'images/jo_malone_bottle.png' },
    { brand: 'Byredo', name: 'La Tulipe', price: '260,000원', img: 'images/byredo_bottle.png' },
    { brand: 'Dior', name: 'Miss Dior', price: '218,000원', img: 'images/coco_mademoiselle.png' },
    { brand: 'Gucci', name: 'Bloom', price: '185,000원', img: 'images/coco_mademoiselle.png' },
    { brand: 'Santa Maria Novella', name: 'Rosa Novella', price: '178,000원', img: 'images/diptyque_bottle.png' }
  ],
  '프루티': [
    { brand: 'Jo Malone', name: 'Blackberry and Bay', price: '220,000원', img: 'images/jo_malone_bottle.png' },
    { brand: 'Diptyque', name: 'Philosykos', price: '235,000원', img: 'images/diptyque_bottle.png' },
    { brand: 'Byredo', name: 'Pulp', price: '260,000원', img: 'images/byredo_bottle.png' },
    { brand: 'Atelier Cologne', name: 'Pomelo Paradis', price: '192,000원', img: 'images/jo_malone_bottle.png' }
  ],
  '머스크': [
    { brand: 'Diptyque', name: 'Fleur de Peau', price: '235,000원', img: 'images/diptyque_bottle.png' },
    { brand: 'Kiehl\'s', name: 'Original Musk', price: '82,000원', img: 'images/le_labo_bottle.png' },
    { brand: 'Byredo', name: 'Blanche', price: '260,000원', img: 'images/byredo_bottle.png' },
    { brand: 'The Body Shop', name: 'White Musk', price: '45,000원', img: 'images/le_labo_bottle.png' }
  ],
  '시트러스': [
    { brand: 'Jo Malone', name: 'Lime Basil and Mandarin', price: '220,000원', img: 'images/jo_malone_bottle.png' },
    { brand: 'Atelier Cologne', name: 'Clementine California', price: '192,000원', img: 'images/jo_malone_bottle.png' },
    { brand: 'Tom Ford', name: 'Neroli Portofino', price: '330,000원', img: 'images/tobacco_vanille.png' },
    { brand: 'Acqua Di Parma', name: 'Fico di Amalfi', price: '205,000원', img: 'images/byredo_bottle.png' }
  ],
  '그린': [
    { brand: 'Diptyque', name: 'L\'Ombre Dans L\'Eau', price: '235,000원', img: 'images/diptyque_bottle.png' },
    { brand: 'Hermes', name: 'Un Jardin Sur Le Nil', price: '168,000원', img: 'images/jo_malone_bottle.png' },
    { brand: 'Aesop', name: 'Hwyl', price: '165,000원', img: 'images/aesop_bottle.png' },
    { brand: 'Sisley', name: 'Eau de Campagne', price: '180,000원', img: 'images/aesop_bottle.png' }
  ],
  '아쿠아틱': [
    { brand: 'Maison Margiela', name: 'Sailing Day', price: '185,000원', img: 'images/maison_margiela_bottle.png' },
    { brand: 'Jo Malone', name: 'Wood Sage and Sea Salt', price: '220,000원', img: 'images/jo_malone_bottle.png' },
    { brand: 'Giorgio Armani', name: 'Acqua Di Gio', price: '135,000원', img: 'images/jo_malone_bottle.png' },
    { brand: 'Davidoff', name: 'Cool Water', price: '68,000원', img: 'images/jo_malone_bottle.png' }
  ]
};

// 키워드별 향 계열 매핑 테이블
const FILTER_SCENT_MAPPING = {
  '출근룩에 어울리는': ['우디', '그린'],
  '봄에 맞는': ['플로럴', '프루티'],
  '은은한': ['머스크', '파우더리'],
  '오래가는': ['오리엔탈', '우디'],
  '시원한': ['아쿠아틱', '시트러스', '그린'],
  '핸드크림': ['머스크', '플로럴', '우디'],
  '디퓨저': ['그린', '시트러스', '플로럴'],
  '향': ['플로럴', '시트러스', '머스크', '우디', '아쿠아틱'],
  '향수': ['플로럴', '시트러스', '머스크', '우디', '아쿠아틱']
};

/**
 * 특정 향 계열에 따라 필요한 개수만큼 향수 목록을 가져오고,
 * 개수가 부족하면 용량 및 에디션 베리에이션을 추가하여 고유한 제품들을 생성합니다.
 */
function getPerfumesForScent(scentName, count = 8) {
  const baseList = PERFUME_DATABASE[scentName] || PERFUME_DATABASE['플로럴'];
  const result = [];

  for (let i = 0; i < count; i++) {
    const baseItem = baseList[i % baseList.length];
    const variationIndex = Math.floor(i / baseList.length);

    let nameSuffix = '';
    let priceMultiplier = 1.0;
    let volume = '50ml';

    if (variationIndex === 1) {
      nameSuffix = ' (Eau de Parfum)';
      priceMultiplier = 1.35;
      volume = '100ml';
    } else if (variationIndex === 2) {
      nameSuffix = ' (Hair Mist)';
      priceMultiplier = 0.65;
      volume = '30ml';
    } else if (variationIndex === 3) {
      nameSuffix = ' (L\'Eau)';
      priceMultiplier = 0.85;
      volume = '50ml';
    } else if (variationIndex > 3) {
      nameSuffix = ' (Intense)';
      priceMultiplier = 1.45;
      volume = '100ml';
    }

    const basePriceNum = parseInt(baseItem.price.replace(/,/g, '').replace('원', ''));
    const finalPriceNum = Math.round((basePriceNum * priceMultiplier) / 1000) * 1000;
    const formattedPrice = finalPriceNum.toLocaleString('ko-KR') + '원';

    result.push({
      brand: baseItem.brand,
      name: baseItem.name + nameSuffix,
      price: formattedPrice,
      img: baseItem.img,
      volume: volume,
      scent: scentName
    });
  }

  return result;
}

/**
 * 여러 필터 조건들이 들어왔을 때, 부합하는 향 계열의 향수 리스트를 균등하게 섞어서 가져옵니다.
 */
function getPerfumesByFilters(filtersArray, count = 8) {
  let targetScents = [];

  filtersArray.forEach(filterVal => {
    const cleanFilter = filterVal.replace('#', '').trim();

    // 1. 직접 향 계열인 경우
    if (PERFUME_DATABASE[cleanFilter]) {
      targetScents.push(cleanFilter);
    }
    // 2. 키워드 매핑 테이블에 존재하는 경우
    else if (FILTER_SCENT_MAPPING[cleanFilter]) {
      targetScents.push(...FILTER_SCENT_MAPPING[cleanFilter]);
    }
  });

  // 중복 제거
  targetScents = [...new Set(targetScents)];

  // 만약 매칭되는 향 계열이 전혀 없다면 기본 인기 향 계열들을 선정
  if (targetScents.length === 0) {
    targetScents = ['플로럴', '우디', '시트러스', '머스크'];
  }

  // 각 향 계열별로 필요한 만큼 뽑아서 골고루 분배
  const perfumesPool = [];
  targetScents.forEach(scent => {
    perfumesPool.push(...getPerfumesForScent(scent, count));
  });

  // 결과 리스트 빌드 (다양한 계열이 번갈아가며 나타나도록)
  const result = [];
  for (let i = 0; i < count; i++) {
    const idx = i % perfumesPool.length;
    result.push(perfumesPool[idx]);
  }

  return result;
}

/**
 * 카드를 엘리먼트로 생성해주는 헬퍼
 * @param {Object} perfume 향수 객체
 * @param {number} height 카드 세로 높이 (px)
 */
function createPerfumeCardElement(perfume, height = 235) {
  const card = document.createElement('div');
  card.className = 'dynamic-card pressable';

  // 기본 카드 스타일링 (프리미엄 톤온톤 스타일)
  card.style.width = '100%';
  card.style.height = `${height}px`;
  card.style.flexShrink = '0';
  card.style.background = 'white';
  card.style.borderRadius = '20px';
  card.style.cursor = 'pointer';
  card.style.overflow = 'hidden';
  card.style.display = 'flex';
  card.style.flexDirection = 'column';
  card.style.alignItems = 'stretch';
  card.style.justifyContent = 'flex-start';
  card.style.border = '0.5px solid #A48D78';
  card.style.boxShadow = '0px 4px 4px rgba(0, 0, 0, 0.08)';
  card.style.transition = 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease, opacity 0.15s ease';

  const isSmall = (height < 200);
  const imgContainerHeight = isSmall ? '90px' : '125px';
  const paddingStyle = isSmall ? '8px 10px' : '12px 14px 14px 14px';
  const brandSize = isSmall ? '11px' : '14px';
  const nameSize = isSmall ? '13px' : '15px';
  const priceSize = isSmall ? '13px' : '15px';

  card.innerHTML = `
    <div style="width: 100%; height: ${imgContainerHeight}; background: white; display: flex; justify-content: center; align-items: center; overflow: hidden; position: relative; border-bottom: 0.5px solid #A48D78;">
      <img src="${perfume.img}" style="max-width: 90%; max-height: 90%; object-fit: contain; transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);" class="perfume-img" />
    </div>
    <div style="padding: ${paddingStyle}; display: flex; flex-direction: column; justify-content: flex-start; gap: 4px; flex: 1; min-height: 0; overflow: hidden;">
      <div style="font-size: ${brandSize}; font-weight: 500; color: #633E1E; text-transform: uppercase; font-family: 'Inter', sans-serif; text-overflow: ellipsis; overflow: hidden; white-space: nowrap; line-height: 1.2; width: 100%; display: block;">
        ${perfume.brand}
      </div>
      <div style="font-size: ${nameSize}; font-weight: 600; color: #633E1E; font-family: 'Inter', sans-serif; text-overflow: ellipsis; overflow: hidden; white-space: nowrap; line-height: 1.2; width: 100%; display: block;">
        ${perfume.name}
      </div>
      <div style="font-size: ${priceSize}; font-weight: 500; color: #633E1E; font-family: 'Inter', sans-serif; text-overflow: ellipsis; overflow: hidden; white-space: nowrap; line-height: 1.2; width: 100%; display: block;">
        ${perfume.price}
      </div>
    </div>
  `;

  // 호버 줌 이펙트 리스너 추가
  const imgEl = card.querySelector('.perfume-img');
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-2px)';
    card.style.boxShadow = '0px 6px 12px rgba(0, 0, 0, 0.12)';
    if (imgEl) imgEl.style.transform = 'scale(1.04)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0)';
    card.style.boxShadow = '0px 4px 4px rgba(0, 0, 0, 0.08)';
    if (imgEl) imgEl.style.transform = 'scale(1)';
  });

  // 카드 클릭 시 상세 페이지로 이동
  card.addEventListener('click', () => {
    showPerfumeDetail(perfume);
  });

  return card;
}

const SCENT_TAG_MAP = {
  '오리엔탈': ['오리엔탈', '스파이시', '오 드 퍼퓸'],
  '우디': ['우디', '머스크', '오 드 퍼퓸'],
  '구르망': ['달콤한', '바닐라', '오 드 퍼퓸'],
  '스파이시': ['스파이시', '레더', '오 드 뚜왈렛'],
  '파우더리': ['파우더리', '플로럴', '오 드 퍼퓸'],
  '플로럴': ['플로럴', '스위트', '오 드 퍼퓸'],
  '프루티': ['프루티', '상큼한', '오 드 뚜왈렛'],
  '머스크': ['머스크', '파우더리', '오 드 퍼퓸'],
  '시트러스': ['시트러스', '프레시', '오 드 뚜왈렛'],
  '그린': ['그린', '허벌', '오 드 퍼퓸'],
  '아쿠아틱': ['시원한', '마린', '오 드 뚜왈렛']
};

const SCENT_NOTES_MAP = {
  '오리엔탈': {
    top: "스파이시한 블랙 페퍼와 달콤한 베르가못이 강렬한 첫인상을 남깁니다",
    middle: "부드럽고 묵직한 오키드와 관능적인 인센스 향이 조화를 이룹니다",
    base: "풍부한 바닐라와 잔잔한 패출리가 깊고 매혹적인 여운을 완성합니다"
  },
  '우디': {
    top: "신선하고 가벼운 나무향, 살짝 달콤한 과일 향이 섞여있어요",
    middle: "부드러운 바이올렛, 은은한 목련꽃 향이 올라와요",
    base: "따뜻하고 포근한 머스크, 은은한 샌달우드로 마무리돼요"
  },
  '구르망': {
    top: "달콤하고 부드러운 코코넛과 베리류의 첫 향이 감미롭습니다",
    middle: "구운 아몬드와 카라멜의 고소하고 달콤한 터치가 드러납니다",
    base: "포근한 바닐라빈과 크리미한 머스크가 입안에 녹아들 듯 마무리됩니다"
  },
  '스파이시': {
    top: "알싸한 카다멈과 프레시한 자몽의 자극적인 첫 향이 스칩니다",
    middle: "시나몬 바크와 풍성한 샤프란이 입체적인 깊이를 선사합니다",
    base: "가죽 향과 묵직한 타바코가 어우러져 강렬하고 세련된 잔향을 남깁니다"
  },
  '파우더리': {
    top: "깨끗한 비누 향과 맑은 알데하이드가 산뜻한 아침을 엽니다",
    middle: "부드러운 아이리스와 장미꽃잎의 우아하고 포근한 조화가 느껴집니다",
    base: "하얀 머스크와 헬리오트로프가 솜털처럼 부드럽게 감싸 안아줍니다"
  },
  '플로럴': {
    top: "이슬을 머금은 신선한 다마스크 장미와 싱그러운 잎사귀 향입니다",
    middle: "활짝 피어난 작약과 자스민이 가득한 정원의 풍성함을 전합니다",
    base: "은은한 화이트 머스크와 부드러운 앰버가 클래식하고 맑게 마감됩니다"
  },
  '프루티': {
    top: "갓 수확한 베리류의 달콤 상큼함과 잘 익은 복숭아 향이 피어납니다",
    middle: "청초한 프리지아와 은은한 애플 블로썸이 화사함을 더합니다",
    base: "차분한 시더우드와 은은한 앰버가 과일의 단맛을 깨끗하게 정리해 줍니다"
  },
  '머스크': {
    top: "투명하고 깨끗한 린넨 셔츠를 입은 듯한 은은한 살내음으로 시작합니다",
    middle: "은방울꽃과 부드러운 화이트 자스민이 피부 위에 자연스럽게 얹어집니다",
    base: "밀키한 센슈얼 머스크와 따뜻한 캐시미어 우드가 포근하게 안착합니다"
  },
  '시트러스': {
    top: "갓 껍질을 벗겨낸 라임과 레몬의 톡 쏘는 청량감이 가득 퍼집니다",
    middle: "싱그러운 버베나와 바질 잎이 쌉싸름하고 깨끗한 허브 터치를 더합니다",
    base: "차분하고 가벼운 베티버와 화이트 머스크가 맑고 시원한 여운을 남깁니다"
  },
  '그린': {
    top: "풀잎에 맺힌 아침 이슬과 젖은 흙내음이 섞인 싱그러운 자연의 향입니다",
    middle: "바람에 흔들리는 갈바눔과 은은한 야생화가 평화롭게 어우러집니다",
    base: "차분한 시더우드와 이끼 향이 깊고 고요한 숲속의 숨결을 완성합니다"
  },
  '아쿠아틱': {
    top: "끝없이 펼쳐진 시원한 바닷바람과 맑은 솔트 향이 코끝을 스칩니다",
    middle: "바다이끼와 부드러운 미네랄 노트가 어우러져 청량한 해변을 연상시킵니다",
    base: "투명한 앰버그리스와 마일드한 패출리가 청량하고 깨끗하게 스며듭니다"
  }
};

function showPerfumeDetail(perfume) {
  const detailContainer = document.getElementById('perfume-detail-container');
  if (!detailContainer) return;

  // 1. 텍스트 및 이미지 설정
  const brandEl = document.getElementById('detail-brand');
  const nameEl = document.getElementById('detail-name');
  const imgEl = document.getElementById('detail-perfume-img');

  if (brandEl) brandEl.textContent = perfume.brand;
  if (nameEl) nameEl.textContent = perfume.name;
  if (imgEl) imgEl.src = perfume.img;

  // 2. 태그 칩스 생성
  const tagsContainer = document.getElementById('detail-tags-container');
  if (tagsContainer) {
    tagsContainer.innerHTML = '';
    const scentName = perfume.scent || '우디';
    const tags = SCENT_TAG_MAP[scentName] || ['우디', '머스크', '오 드 퍼퓸'];
    tags.forEach(tag => {
      const chip = document.createElement('div');
      chip.style.display = 'inline-flex';
      chip.style.alignItems = 'center';
      chip.style.justifyContent = 'center';
      chip.style.height = '32px';
      chip.style.padding = '0 12px';
      chip.style.background = '#EBE2DD';
      chip.style.borderRadius = '100px';
      chip.style.color = '#633E1E';
      chip.style.fontSize = '15px';
      chip.style.fontFamily = "'Inter', sans-serif";
      chip.style.fontWeight = '400';
      chip.style.lineHeight = '25px';
      chip.style.userSelect = 'none';
      chip.textContent = tag;
      tagsContainer.appendChild(chip);
    });
  }

  // 3. 향의 흐름 노트 텍스트 설정
  const noteTopEl = document.getElementById('detail-note-top');
  const noteMiddleEl = document.getElementById('detail-note-middle');
  const noteBaseEl = document.getElementById('detail-note-base');

  const scentName = perfume.scent || '우디';
  const notes = SCENT_NOTES_MAP[scentName] || SCENT_NOTES_MAP['우디'];

  if (noteTopEl) noteTopEl.textContent = notes.top;
  if (noteMiddleEl) noteMiddleEl.textContent = notes.middle;
  if (noteBaseEl) noteBaseEl.textContent = notes.base;

  // 하트 아이콘 초기화 (빈 하트)
  const heartIcon = document.getElementById('detail-heart-icon');
  if (heartIcon) {
    const path = heartIcon.querySelector('path');
    if (path) path.setAttribute('fill', 'none');
  }

  // 4. 상세 설명 컨테이너 노출
  detailContainer.style.display = 'block';
}

// 상세 페이지 공통 인터랙션 리스너 등록
document.addEventListener('DOMContentLoaded', () => {
  const backBtn = document.getElementById('detail-back-btn');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      const detailContainer = document.getElementById('perfume-detail-container');
      if (detailContainer) {
        detailContainer.style.display = 'none';
      }
    });
  }

  // 하트 찜하기 버튼 토글
  const likeBtn = document.getElementById('detail-like-btn');
  if (likeBtn) {
    likeBtn.addEventListener('click', () => {
      const heartIcon = document.getElementById('detail-heart-icon');
      if (heartIcon) {
        const path = heartIcon.querySelector('path');
        if (path) {
          const isLiked = path.getAttribute('fill') === '#633E1E';
          if (isLiked) {
            path.setAttribute('fill', 'none');
          } else {
            path.setAttribute('fill', '#633E1E');
          }
        }
      }
    });
  }

  // 장바구니 버튼
  const cartBtn = document.getElementById('detail-action-cart');
  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      alert('장바구니에 추가되었습니다.');
    });
  }

  // 바로 구매하기 버튼
  const buyBtn = document.getElementById('detail-action-buy');
  if (buyBtn) {
    buyBtn.addEventListener('click', () => {
      alert('구매를 진행합니다.');
    });
  }
});
