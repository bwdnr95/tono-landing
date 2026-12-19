# 토노오퍼레이션 · 93차 배포 전 검토

이 문서는 93차 시안 당시의 검토 기록이다. 이후 정식 배포를 거쳤다. 현재 브랜드, 실제 경로 및 검색 점검 기준은 [브랜드 운영 가이드](docs/brand/README.md)를 우선한다. 검토용 화면은 상담 정보를 전송하지 않는다.

## 검토 순서

1. [PC·모바일 전환 보기](http://127.0.0.1:49193/review.html)에서 첫 화면과 네 사업의 구분을 확인한다. 검토 도구는 이 PC의 로컬 서버에 연결된다. PDF는 화면과 링크 검토에 사용하고 계산기·이미지 확대·양식 검토는 브라우저에서 진행한다.
2. [위탁운영](http://127.0.0.1:49193/service/management)에서 소유주 정산 예시를 열고 지출 항목에서 상담으로 이동한다.
3. [운영 프로그램](http://127.0.0.1:49193/service/software)에서 키오스크와 AI 답변 초안을 확인하고 기존 프로그램 연동 상담을 선택한다. 장비 연동과 설치는 개별 협의다.
4. [예약대행](http://127.0.0.1:49193/service/reservation)에서 요금 결정과 성과 확인 방법을 읽고 비용 상담을 연다. 93차에 제안한 월 대행료를 충당하기 위한 추가 매출 검토를 실제 견적 단계에서도 제공할지 공개 전에 확정한다.
5. [리브랜딩](http://127.0.0.1:49193/service/rebranding)에서 제주 구옥 도면과 투자비 계산을 확인한다. [프로젝트 상세](http://127.0.0.1:49193/portfolio/jeju-house)의 공사 진행 상태와 렌더링 표기가 공개 시점에 맞는지 확인한다.
6. 상담 폼에서는 ‘예시로 채우기’를 사용한다. 전화·카카오톡·이메일·직판 채널은 실제 외부 연결이므로 검토용 신청과 구분한다.

## 검색 노출 보호

| 항목 | 개편 전 공개 페이지에서 확인한 값 | 공개용 빌드에서 확인한 값 |
| --- | --- | --- |
| 기존 네 주소 | 홈, /service, /portfolio, /contact 모두 200 | 동일한 경로와 www 대표 주소 유지 |
| 홈 H1 | 두 개 | 한 개 |
| 사이트맵 | 기존 주소 4개 | 기존 주소 4개와 사업 상세 4개, 제주 구옥, 회사 소개 등 10개 |
| /favicon.ico | 404 | 아이콘 파일과 192px PNG 포함 |
| robots.txt | 전체 경로 수집 허용, www 사이트맵 안내 | 동일한 정책 유지 |
| 브랜드 | 토노오퍼레이션, TONO OPERATION, TONIFY | 회사명과 연락처 유지, 서비스 비교와 프로그램 상세에서 TONIFY와 TONO의 관계 설명 |

- 초기 HTML에 제목, 설명, 본문, FAQ가 있는 페이지의 질문과 답변, 내부 링크, 공유 이미지와 JSON-LD를 포함한다. 회사와 웹사이트의 식별자를 통일하고 서비스 제공자와 프로그램 개발사를 연결한다.
- `frontend/src/site.ts`의 주소에서 페이지와 사이트맵을 함께 생성한다. 상담 관심사 매개변수, 완료 상태, 검토 페이지, API, 직판 도메인은 사이트맵에서 제외한다.
- 검토용 빌드에는 noindex, nofollow 및 robots.txt 수집 차단을 적용한다. 공개용과 검토용 출력 디렉터리를 섞지 않는다. 프리뷰 차단은 접근 인증 기능과 다르다.
- 검색 수집 허용은 노출이나 인용을 보장하지 않는다. [OpenAI 크롤러 안내](https://developers.openai.com/api/docs/bots)와 [Google 생성형 검색 안내](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=ko)를 기준으로 공개 후 실제 응답과 인용을 별도로 확인한다.

## 공개 전후 확인

- 이번 비교는 공개 주소의 기술 상태를 확인했다. 배포 직전에는 Search Console·네이버 서치어드바이저의 기존 네 주소별 수집과 색인, 최근 28일 노출과 클릭을 따로 보존한다. 기존 ChatGPT 질문은 같은 문장과 검색 조건으로 다시 확인해 브랜드 언급과 공식 홈페이지 인용 URL을 나눠 기록한다.
- 대표가 검토를 마치면 기존 작업 사본의 미커밋 변경을 대조한다. 실제 서비스 배포는 별도 진행한다. 그때 실제 알림 수신과 저장도 통제된 테스트 문의로 확인한다. 이번 테스트에서는 모든 전송 대상을 대역으로 교체했다.
- 공개 후 www 및 루트 도메인 전환, 10개 주소 직접 방문과 새로고침, 알 수 없는 경로의 404, CDN의 수집 허용, robots.txt, 사이트맵, 파비콘, 두 검색 도구의 소유 확인 파일을 확인한다.
- 운영 도메인에서 새 XML을 확인한 후 [Google 사이트맵 안내](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap?hl=ko)와 [네이버 사이트맵 안내](https://searchadvisor.naver.com/guide/request-feed)에 따라 기존 등록 상태와 최근 읽기 오류를 점검한다. 제출 주소는 `https://www.tono-operation.com/sitemap.xml`이다.
- 7일 및 28일 후 기존 네 주소와 신규 여섯 주소의 검색 유입, 브랜드 언급, 공식 사이트 인용, 사업별 유효 상담을 나눠 비교한다. 점검일은 순위 반영 기한을 뜻하지 않는다.

## 상담 유입 확인

홈의 `#pain`, `#solution`, `#service`, `#about`, `#contact` 링크를 유지한다.

홈에서는 대표가 제공한 계약 실적 512실을 공개용 빌드와 미리보기에 동일하게 표시한다. 위탁운영 37곳 192실, 예약대행 158실, 프로그램 단독 이용 20곳 162실의 합계다. 프로그램에 등록한 활성 객실 수와 집계 기준이 다르다. 계약 원장 대조는 별도로 진행하지 않았다.

배포 후 Vercel의 API 로그에서 `consultation_accepted`를 찾아 `channel`과 `service` 조합별로 접수 건수를 센다. 알림 실패로 접수가 거절되거나 미리보기로 끝나면 이 이벤트는 기록되지 않는다. 실제 문의를 완료한 건수이며 중복 이용자를 합치거나 계약 체결을 판별하지 않는다.

| 항목 | 기록 기준 |
| --- | --- |
| 유입 | google, naver, chatgpt, instagram, daangn을 구분한다. 다른 사이트는 other, 출처 미제공 또는 저장 제한은 unknown이다. |
| 상담 | manage 위탁운영, book 예약대행, tech 운영 프로그램, renew 리브랜딩, unknown 미정 |
| 범위 | 허용된 utm_source가 우선이며 그 외에는 직전 사이트의 도메인으로 분류한다. 같은 탭의 내부 이동 동안 채널명을 유지한다. Google 일반 검색과 AI 요약 유입은 분리할 수 없다. |
| 데이터 | 새 집계 로그에는 정해진 이벤트명과 채널, 분야만 넣는다. 원본 링크, 검색어, 상담 내용, 연락처는 제외한다. 별도 분석 도구를 연결하지 않는다. |

프로필에 링크를 설정할 때 사용할 주소다. 검색 대표 주소와 사이트맵에는 매개변수를 넣지 않는다.

- 당근 [홈페이지](https://www.tono-operation.com/?utm_source=daangn)
- 네이버 [홈페이지](https://www.tono-operation.com/?utm_source=naver)
- 인스타그램 [홈페이지](https://www.tono-operation.com/?utm_source=instagram)
- ChatGPT [홈페이지](https://www.tono-operation.com/?utm_source=chatgpt.com)

## 개발과 확인 명령

`frontend`에서 `npm ci` 후 아래 순서로 실행한다.

```sh
npm run build
npm run build:review
npm run test:site
npm run preview:review -- --port 49193 --strictPort
```

일반 빌드는 `dist`, 로컬 검토용 빌드는 `dist-review`에 생성한다. Vercel Preview 환경에서는 일반 빌드 명령도 검토용 차단 설정을 적용한다. 공개 결과물 점검은 VERCEL_ENV가 preview로 설정되지 않은 로컬 환경에서 실행한다.

한글 본문이 바뀌면 `fonttools[woff]`를 설치한 환경에서 `python scripts/subset_font.py`로 경량 글꼴을 다시 만든다. 원본 및 라이선스는 `public/fonts`에 보관한다.

Python API 테스트는 저장소 루트에서 `requirements.txt` 의존성을 설치한 환경으로 `python -m unittest discover -s tests -v`를 실행한다.
