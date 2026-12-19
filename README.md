# 천년고집 흑염소 진액 — 판매 홈페이지

전남 장흥 **농장주 이경동**의 원테이크 판매용 랜딩·주문 페이지.
정적 HTML/CSS/JS 1페이지로, 빌드 도구 없이 GitHub Pages에서 바로 동작합니다.

- 공개 주소: https://djaeogus321-del.github.io/cheonnyeon-blackgoat/
- 저장소: https://github.com/djaeogus321-del/cheonnyeon-blackgoat
- 문의·주문 전화: 010-2324-1190 (`tel:01023241190`)

## 구성 (2026-12-19 1차 A~E + 모바일 2차 A~F 반영)

| 순서 | 섹션 | 내용 |
| --- | --- | --- |
| 0 | 헤더 | sticky 헤더(#075), 모바일 햄버거 메뉴(#065), 전화 아이콘 |
| 1 | 히어로 | #005 Mask reveal h1, #167 SCROLL 큐, 구매하기(금색)/전화 주문(테두리) |
| 2 | 신뢰 배지 4 | #002 Stagger, 4번 배지 #022 Light sweep |
| 3 | 01 흑염소 고르는 기준 | #080 Highlighter, 인용문(blockquote) 제거 |
| 4 | 흑염소 이야기 | #145 Timeline on scroll |
| 5 | 02 농장 이야기 | 방목장 사진 #152 Zoom on scroll → 농장 포인트 4개 #076 Pinning → 농장 영상(대표 쇼츠 + 유튜브 영상 6개 클릭 재생 그리드 + 채널/쇼츠 링크 + 우수모범농가 소식) → 영상에서 가져온 농장 사진 6장(라이트박스) → 동물복지 심사 안내 |
| 6 | 03 다른 이유 | 숫자 카드 #007 Count-up 4개(47%·14kg·100%·2m, 2×2), PILLAR 03(원물·추출), 흑염소 함량 47% 카드 |
| 7 | 만드는 과정 | 4단계 #147 Stacking cards + 농장주 유튜브 채널 소개 인용(암컷 흑염소·기름기 제거·저온 추출 72시간 등) |
| 8 | 인증서 | #148 배경색 전환(아이보리→#1F3A29), 라이트박스, 구매하기 반복. 빈칸 카드 3장은 `hidden`(HTML 유지) |
| 8.5 | 동물복지 인증 심사 진행 중 (#welfare) | 현재 심사 중 사실 표시, 선례가 없어 기준을 새로 잡는 과정·전국 기준이 되어 간다는 스토리, '심사 진행 중' 도장 |
| 9 | 후기 | 실제 후기 확보 전까지 섹션 전체 `hidden` (HTML·#058 Carousel 유지, 헤더·푸터 후기 링크도 `hidden`) |
| 10 | 05 14일 만족 보장 | 조건 박스, #001 Pop-in 도장 |
| 11 | 효도 선물 | 아이콘 4개, #164 Countdown([마감 일시] 확정 시 동작) |
| 12 | 농장주 편지 | #146 Scroll text reveal + 구매/전화 버튼 |
| 13 | 주문 | 제품 카드 2개(추천 1개 금색 테두리), 제품 정보 표, `전화·문자로 주문하기` 접이식 패널(#052 Accordion 0.35s: 1 용도 → 2 제품·수량 → 3 주문하실 분 → 4 받는 분), 카카오톡 상담 버튼 |
| 14 | 자주 묻는 질문 | #052 Accordion 7개 |
| 15 | 푸터 | 사업자 정보, 이용약관·사업자정보 확인 링크 |
| 16 | 하단 고정 바 | [전화 주문][구매하기]. #151 Back-to-top은 PC 전용(모바일 768px 이하 숨김) |

## 파일

| 파일 | 내용 |
| --- | --- |
| `index.html` | 전체 페이지 |
| `styles.css` | 색·타이포·레이아웃 + 모션 (한지 아이보리 `#FAF7F2`/`#F3EDE2`, 먹빛 `#15120F`, 놋쇠 골드 `#B4873C`/`#EBC97E`, 딥 그린 `#274A32`/`#1B3524`) |
| `app.js` | 헤더/메뉴, 라이트박스, 유튜브 임베드, 주문서(선물용 필드 포함), 모션 16종 |
| `assets/img/` | 농장·인증서 사진 + `og.jpg` + 유튜브 `yt-*.jpg` (아래 표) |
| `assets/fonts/hahmlet-sub.woff2` | 제목용 Hahmlet 서브셋 (페이지 글자만) |

모션은 `html.motion` 클래스가 있을 때만 켜집니다 (`prefers-reduced-motion: reduce`면 붙지 않음, JS 오류 시에도 해제).

### 모바일(768px 이하) 전용 규칙 — 2차 수정
- 히어로 SCROLL 표시·맨 위로 버튼 숨김
- 농장 포인트: 화면 고정 해제, 사진 1장 + 번호 + 제목 + 설명을 세로 4개 나열(각 항목 아래→제자리 1회 등장). PC는 고정 유지, 나가는 단계가 사라진 뒤 들어오는 단계가 나타남
- 방목장 사진 확대: 사진 위 문구 삭제, 스크롤 거리 190svh(이동 0.9화면)
- 설 배송 마감 카운트다운 4칸 한 줄(`flex-wrap: nowrap`)

## 아직 비어 있는 항목 ([ ] 확정 후 채우기)

`index.html`에서 `[ ]`로 검색하면 됩니다.

1. `[기존 붓글씨 로고 이미지]` — 헤더 로고 이미지 (브랜드명 "천년고집 흑염소" 반영 완료)
2. `[카페24 상품 URL]` — 구매하기 버튼 6곳(히어로·인증서 아래·제품 카드 2개·편지·하단 바). **주소를 받기 전까지 모두 `href="#order"`로 연결**되어 있음
3. `[카카오톡 채널 URL]` — 주문 안내 카드의 카카오톡 상담 버튼. **주소를 받기 전까지 `href="#order"`**
4. 제품 카드: `[제품 사진]`, `[ ]`(제품명), `[__포 × __ml]`(진액) / `[__g × __환]`(환), `[가격]`, 배송비
5. 제품 정보 표: 원재료·1포 용량·섭취 방법·보관·소비기한·제조원
6. 14일 보장 조건: 일부 드신 후 가능 여부·1인 1회 여부·반품 방법 (기준일은 `[수령일부터 14일]`)
7. 설 배송 마감 `[마감 일시]` — `#countdown`의 `data-deadline`에 `2027-01-30 18:00` 형식으로 입력하면 카운트다운이 동작
8. 후기 4장 `[실제 후기 내용]`·`[구매 구성]`·`[날짜]`·`[사진]` (실제 후기만) — `#reviews`의 `hidden`을 빼면 보임
9. 인증서 빈칸 카드 3장: `[증빙 문구 그대로]`, 무항생제 인증서 `[인증서 확인 후]`, 도축장·제조공장 HACCP `[인증서 확인 후]` — 각 `article.cert-pending`의 `hidden`을 빼면 보임
10. 만드는 과정 02 도축 `[HACCP 도축장명]`
11. 동물복지 카드 문구 `[제공 여부 확인]` (영상 캡션 `[정확한 채널명]`은 유튜브 채널 `경동농장 흑염소댁`으로 반영 완료)
12. 가격 확정 후 주문서 위 노란 안내 블록(`#optNotice`)은 통째로 삭제
13. 푸터: 통신판매업 신고번호·이메일·호스팅 제공자·이용약관 URL·공정위 사업자정보 확인 링크 (상호 "천년 흑염소"·대표자 엄채빈·사업자등록번호 531-14-03041·사업장 주소는 사업자등록증 기준으로 반영 완료)

## 사진 출처 (2026-12-19 농장 제공 사진)

| 파일 | 내용 |
| --- | --- |
| `rep-goats.jpg` | 농장주 이경동 대표 (히어로 배경) |
| `rep-barn.jpg` | 축사 안 농장주 (01 섹션) |
| `hero.jpg` | 넓은 자연 방목 (02 섹션 방목장 확대 · 농장 포인트 04) |
| `barn-2floor.jpg` | 2층 고상축사 흑염소 (농장 포인트 01) |
| `barn-interior.jpg` | 고상축사 내부 사료·물 시설 (농장 포인트 02) |
| `barn-goats.jpg` | 고상축사에서 자라는 흑염소 (농장 포인트 03) |
| `cert-haccp.jpg` | HACCP 안전관리인증서 원본 (제2026-5-0355호) |
| `cert-cleanfarm.jpg` | 깨끗한 축산농장 지정서 원본 (지정번호 006-26-7-8934) |
| `video-poster.jpg` | 유튜브 쇼츠 `vwyiPTERrwY` 썸네일 |
| `og.jpg` | 공유용 이미지 (수정 지시서 문구로 재제작) |

## 유튜브 채널 자료 (2026-12-19 조사 · 경동농장 흑염소댁 @1st_blackgoat)

- 채널: `https://www.youtube.com/@1st_blackgoat` — 농장주 직접 운영, 구독자 약 2.64천명, 영상 361개(롱폼 50 + 쇼츠 311)
- 영상 카드 썸네일 `yt-grass.jpg`(MY84P0s6YL0), `yt-feed.jpg`(dQLNpdqOr0M), `yt-barn.jpg`(yZtF5nwPz7k), `yt-maternity-thumb.jpg`(KBEy0WSdsXk), `yt-hay.jpg`(EmB8TQx-wKQ), `yt-yard.jpg`(VjHsDhGekNM)
- 영상 화면 사진 `yt-photo-graze.jpg`(JYzZGcjEWIs), `yt-photo-feeding.jpg`(yZtF5nwPz7k), `yt-photo-kid.jpg`·`yt-photo-darkgoat.jpg`(YGcN0gcj2ok / 2UXdLpG0C1g), `yt-photo-maternity.jpg`(KBEy0WSdsXk), `yt-photo-feedmix.jpg`(dQLNpdqOr0M)
- 쓰지 않은 자료: 조회수·효능 해시태그가 붙은 쇼츠 제목(`#흑염소효능` 등), '상위 1%/0.1%', '전국 2곳 선정' 등 미증빙 최상급 표현, '무항생제 인증 완료'(인증서 미확보), 채널 소개의 가격(180포 70만원)·연락처(010-6748-0333)는 확인 요청용으로만 보관

## 수정 방법

1. 파일 수정 후 커밋·푸시 → GitHub Pages 자동 반영 (약 1분)
2. 제목용 폰트에 새 글자가 생기면 `hahmlet-sub.woff2` 서브셋을 다시 만든다

```bash
python3 -c "
html=open('index.html',encoding='utf-8').read()
open('_chars.txt','w',encoding='utf-8').write(''.join(sorted(set(html))+list('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!?.,:;()[]{}%+×·—–…~')))
"
python3 -m fontTools.subset /workspace/.fonts/Hahmlet.ttf --text-file=_chars.txt --flavor=woff2 \
  --output-file=assets/fonts/hahmlet-sub.woff2 --layout-features='*' --no-hinting
```
