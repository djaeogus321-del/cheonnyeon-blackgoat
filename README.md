# 천년흑염소 농장 — 판매 홈페이지

전남 장흥 **천년흑염소 농장**(대표 이경동)의 원테이크 판매용 랜딩·주문 페이지.
정적 HTML/CSS/JS 1페이지로, 빌드 도구 없이 GitHub Pages에서 바로 동작합니다.

- 공개 주소: https://djaeogus321-del.github.io/cheonnyeon-blackgoat/
- 저장소: https://github.com/djaeogus321-del/cheonnyeon-blackgoat
- 문의·주문 전화: 010-2324-1190 (`tel:01023241190`)

## 구성

| 파일 | 내용 |
| --- | --- |
| `index.html` | 전체 페이지 (히어로 → 신뢰 배지 → 농장 이야기 → 사육 환경·영상 → 다른 이유 → 인증서 → 14일 보장 → 주문 → 푸터) |
| `styles.css` | 색·타이포·레이아웃 (한지 아이보리 `#FAF7F2` / `#F3EDE2`, 먹빛 `#1C1917`, 놋쇠 골드 `#A67C37`·`#C59B4E`, 딥 포레스트 그린 `#2D4F38`) |
| `app.js` | 라이트박스, 유튜브 쇼츠 임베드(클릭 재생), 주문서 생성(문자 링크·복사), 스크롤 등장 효과 |
| `assets/img/` | 웹용으로 리사이즈한 농장·인증서 사진 (가로 1200px 이하 JPEG) + `og.jpg` |
| `assets/fonts/hahmlet-sub.woff2` | 제목용 Hahmlet(네이버 한글한글아름답게, OFL) 서브셋 (페이지에 쓰인 글자만) |
| `.nojekyll` | GitHub Pages에서 Jekyll 처리 없이 정적 파일 그대로 서빙 |

본문 글꼴은 jsDelivr의 Pretendard 가변 폰트(동적 서브셋)를 쓰고, 실패 시 시스템 한글 글꼴로 대체됩니다.

## 사진 출처 (2026-12-19 농장 제공 사진)

| 파일 | 원본 |
| --- | --- |
| `hero.jpg` | `attachments/2026-12-19/1778724519197-de44232d87524a54a2cbdfd2aa05a79f.jpg` (넓은 자연 방목) |
| `rep-goats.jpg` | `1778724519226-4df8b4481c574e40a0c4043f747d3a13.jpg` (농장주 이경동 대표) |
| `rep-barn.jpg` | `1778724519314-6dc122d1f2dc4dfaa12b933d71565b85.jpg` (축사 안 농장주) |
| `barn-2floor.jpg` | `1778724519338-d95b2dcc5ea2421f916944b7dd033aca.jpg` (검은 여백 제거 후) |
| `barn-interior.jpg` | `1778724486813-7b7837c9ad4f43f598cad6b20d0650a3.jpg` |
| `barn-goats.jpg` | `20241029_152206_IMG_3407-9a12c0ba785f4832821c58627e98c163.jpg` |
| `cert-haccp.jpg` | `1791596145931-5857d6e975ad468a972c6bdf881712af.jpg` (HACCP 안전관리인증서 원본) |
| `cert-cleanfarm.jpg` | `1791596145994-3294c05b451840cbab59c90b31c8142d.jpg` (깨끗한 축산농장 지정서 원본) |
| `video-poster.jpg` | 유튜브 쇼츠 `vwyiPTERrwY` 공식 썸네일 (i.ytimg.com, 540×960) |

같은 인증서의 갤러리 캡처(`Screenshot_20261010_103629/103631`)는 중복이라 넣지 않았습니다.「원본 파일」 열의 경로는 작업 시 받은 첨부 파일 기준입니다.

## 아직 비어 있는 항목 (확정 후 채우기)

1. **상품 구성·용량·가격** — 주문 섹션의 옵션 카드 2개(`1개월분 30포 예시`, `2개월분 60포 예시`)는
   플레이스홀더입니다. `가격 · 용량 입력 예정` 문구를 실제 값으로 바꾸고, 옵션을 확정 구성으로 교체하세요.
   (가짜 가격은 넣지 않은 상태입니다.)
2. **온라인 결제** — 현재는 주문서를 문자·전화로 접수하는 방식입니다. 결제 수단(계좌이체·카드·간편결제 등)이
   정해지면 주문 섹션의 `결제` 안내와 푸터에 반영합니다.
3. **선물 포장·감사 카드** — 상담 시 안내 문구로만 들어가 있습니다. 실제 포장 옵션(추가 비용 등)이 정해지면 반영합니다.
4. **동물복지 인증** — 절차 진행 중으로 표기했습니다. 인증 완료 시 문구를 갱신합니다.
5. **사업자 정보** — 상호·대표·주소·전화만 있습니다. 사업자등록번호·통신판매업 신고번호는 확인 후 푸터에 추가합니다.

## 수정 방법

1. 파일 수정 후 커밋·푸시 → GitHub Pages 자동 반영 (약 1분)
2. 제목용 폰트에 새 글자가 생기면 `hahmlet-sub.woff2` 서브셋을 다시 만든다 (아래 스크립트는 `index.html`의 모든 글자를 포함)

```bash
python3 -c "
html=open('index.html',encoding='utf-8').read()
open('_chars.txt','w',encoding='utf-8').write(''.join(sorted(set(html))+list('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!?.,:;()[]{}%+×·—–…')))
"
python3 -m fontTools.subset Hahmlet.ttf --text-file=_chars.txt --flavor=woff2 \
  --output-file=assets/fonts/hahmlet-sub.woff2 --layout-features='*' --no-hinting
```
