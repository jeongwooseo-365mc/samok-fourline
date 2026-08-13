# 사인오목 — FOUR MAN OMOK

사인오목의 Tauri 2 기반 설치 앱 빌드 저장소입니다.

웹 게임은 [공개 서비스](https://samok-fourline.exact-dove-3008.chatgpt.site)에서 제공되며, Android·Windows·macOS 앱은 이 주소를 전용 전체 화면 클라이언트로 실행합니다. 따라서 UI와 게임 업데이트는 앱 재설치 없이 반영되며, 실행에는 네트워크 연결이 필요합니다.

## 자동 빌드 산출물

`main` 브랜치에 푸시하거나 GitHub Actions에서 수동 실행하면 다음 파일을 생성합니다.

- Android: `Sainomok-Android-Phone-Tablet.apk` (휴대폰·태블릿 공용)
- Windows: NSIS `*-setup.exe`
- macOS: `Sainomok-macOS-Universal.app.zip` (Apple Silicon + Intel)

앱 아이콘은 `desktop/app-icon.svg`에서 빌드 시 자동 생성됩니다. Android는 가로 화면, 몰입형 시스템 바, 키보드 `adjustPan` 정책을 적용합니다.

## 로컬 확인

```bash
cd desktop
npm ci
npm run verify
npm run prepare:icons
```

플랫폼별 빌드는 `npm run build:android`, `npm run build:windows`, `npm run build:macos`를 사용합니다.
