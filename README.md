# 인커라 괴도 사건

모바일 브라우저에서 진행하는 10분 제한, 5문제 웹 게임입니다. 공개 사이트는 [https://ehdns.github.io/happycuk/](https://ehdns.github.io/happycuk/)입니다.

## 구성

- `index.html`: 게임 화면과 동작
- `fonts/`: Galmuri 11 글꼴 및 SIL Open Font License

## 유입 경로

- `https://ehdns.github.io/happycuk/#card`: 표적 카드 경로로 표시합니다.
- `https://ehdns.github.io/happycuk/#notice`: 예고장 경로로 표시합니다.
- 해시 없이 접속하면 일반 첫 화면으로 시작합니다.

Apps Script 응모 접수를 연결하면 유입 경로가 응모 기록에 각각 `표적 카드`, `예고장`, `직접 접속`으로 남습니다.

첫 화면의 `게임 시작` 버튼을 누르면 타이머가 시작되고 첫 문제로 이동합니다.

## 배포 및 응모

GitHub Pages는 `main` 브랜치의 저장소 루트에서 배포합니다. 응모 접수용 Apps Script는 브라우저 배포 파일에 포함하지 않습니다. 현재 `index.html`의 `SHEET_URL`이 비어 있어 온라인 응모 접수는 설정되어 있지 않습니다.

## 글꼴 라이선스

Galmuri는 Lee Minseo의 글꼴이며 SIL Open Font License 1.1을 따릅니다. `fonts/LICENSE.txt`를 함께 배포하세요.
