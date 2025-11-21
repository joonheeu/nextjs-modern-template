# Next.js 15 Template

> Next.js 15 App Router + TypeScript + Tailwind CSS + shadcn/ui + Prettier

현대적인 Next.js 프로젝트를 빠르게 시작할 수 있는 템플릿입니다.

## ✨ 포함된 기능

- **Next.js 15** (App Router)
- **TypeScript** - 타입 안정성
- **Tailwind CSS v4** - 유틸리티 기반 스타일링
- **shadcn/ui** - 30+ 개의 재사용 가능한 컴포넌트
- **Prettier** - 코드 포맷팅
- **ESLint** - 코드 품질 검사
- **다크모드** - next-themes 기반 테마 토글
- **Vitest** - 단위 테스트
- **GitHub Actions** - CI/CD 자동화

## 🚀 빠른 시작

### 1. 프로젝트 생성

```bash
# 템플릿을 사용하여 새 프로젝트 생성
npx create-next-app@latest my-app --template ./template

# 또는 직접 복사
cp -r template my-app
cd my-app
pnpm install
```

### 2. 환경 변수 설정

```bash
cp .env.example .env.local
```

필요한 환경 변수를 `.env.local`에 설정하세요.

### 3. 개발 서버 실행

```bash
pnpm dev
```

개발 서버가 [http://localhost:3000](http://localhost:3000)에서 실행됩니다.

## 📦 사용 가능한 스크립트

```bash
# 개발 서버 실행
pnpm dev

# 프로덕션 빌드
pnpm build

# 프로덕션 서버 실행
pnpm start

# 코드 포맷팅
pnpm format

# 포맷팅 검사
pnpm format:check

# 린트 검사
pnpm lint

# 테스트 실행
pnpm test

# 테스트 커버리지
pnpm test:coverage

# 예시 파일 제거
pnpm examples:remove

# 예시 파일 복원 (Git 필요)
pnpm examples:restore
```

## 📁 프로젝트 구조

```
.
├── app/                    # Next.js App Router
│   ├── api/               # API 라우트 예시
│   ├── examples/          # 컴포넌트 예시 페이지
│   ├── layout.tsx         # 루트 레이아웃
│   ├── page.tsx          # 홈 페이지
│   ├── error.tsx         # 에러 바운더리 (세그먼트별)
│   ├── global-error.tsx  # 전역 에러 바운더리
│   ├── loading.tsx       # 로딩 UI
│   ├── not-found.tsx     # 404 페이지
│   ├── global-not-found.tsx # 전역 404 페이지 (experimental)
│   └── template.tsx      # 템플릿 (상태 미유지 레이아웃)
├── components/           # React 컴포넌트
│   ├── icons/           # 아이콘 컴포넌트 및 예시
│   ├── theme/           # 테마 관련 컴포넌트
│   └── ui/              # shadcn/ui 컴포넌트
├── utils/                # 유틸리티 함수
│   ├── ui.ts            # cn 함수 (Tailwind 클래스 병합)
│   ├── url.ts           # URL 유틸리티
│   ├── date.ts          # 날짜 포맷팅
│   ├── number.ts        # 숫자 포맷팅
│   ├── string.ts        # 문자열 유틸리티
│   └── index.ts         # 통합 export
├── constants/            # 상수 및 설정
│   └── metadata.ts      # 메타데이터 생성 함수
├── scripts/             # 유틸리티 스크립트
│   ├── remove-examples.ts    # 예시 파일 제거
│   └── restore-examples.ts   # 예시 파일 복원
├── styles/               # 전역 스타일
│   └── globals.css      # Tailwind CSS 설정
├── public/              # 정적 파일
├── app/
│   └── examples/       # 컴포넌트 예시 페이지
└── middleware.ts        # Next.js 미들웨어
```

## 🎨 아이콘 사용

모든 등록된 어댑터의 아이콘을 자동으로 타입으로 정의하여 타입 안전하게 사용할 수 있습니다.

### 그룹 사용 (권장)

```tsx
import { Actions, Navigation } from "@/components/icons";

<Actions.Search className="h-6 w-6" />
<Navigation.Home className="h-6 w-6" />
<Actions.Plus className="h-6 w-6" />
```

### 레지스트리에서 직접 가져오기

```tsx
import { iconRegistry } from "@/components/icons";

const HomeIcon = iconRegistry.getIcon("Home");
{
  HomeIcon && <HomeIcon className="h-6 w-6" />;
}
```

### 변수 형태

```tsx
import { toIconVariable } from "@/components/icons";

const HomeIcon = toIconVariable("Home");
const UserIcon = toIconVariable("User");

{
  HomeIcon && <HomeIcon className="h-6 w-6" />;
}
{
  UserIcon && <UserIcon className="h-6 w-6" />;
}
```

### Button과 함께 사용

```tsx
import { Button } from "@/components/ui/button";
import { Actions, Navigation } from "@/components/icons";

<Button>
  <Navigation.Home className="mr-2 h-4 w-4" />
  Home
</Button>;
```

### 새 아이콘 그룹 생성

`components/icons/groups.ts` 파일에서 새 그룹을 쉽게 만들 수 있습니다:

```tsx
import { createIconGroup } from "@/components/icons";

export const MyGroup = createIconGroup(["Home", "Search", "Settings"] as const);
```

그룹을 사용하면 타입 안전성과 자동완성을 제공합니다:

```tsx
import { MyGroup } from "@/components/icons";

<MyGroup.Home className="w-4 h-4" />
<MyGroup.Search className="w-4 h-4" />
```

### 다른 아이콘 라이브러리 사용하기

시스템은 확장 가능한 구조로 설계되어 있어 다른 아이콘 라이브러리도 쉽게 추가할 수 있습니다:

1. **어댑터 생성**: `components/icons/adapters/` 폴더에 새 어댑터 파일 생성
2. **어댑터 등록**: `icon-registry.ts`에서 어댑터 등록
3. **별칭 설정**: `config.ts`에서 별칭 정의 시 `library` 옵션 지정

예시는 `components/icons/adapters/react-icons.example.ts` 파일을 참고하세요.

## 🎨 shadcn/ui 컴포넌트

이 템플릿에는 30개 이상의 shadcn/ui 컴포넌트가 포함되어 있습니다:

- **폼**: Button, Input, Textarea, Select, Checkbox, Radio, Switch, Slider, Form
- **레이아웃**: Card, Separator, Sheet, Dialog, Popover, Alert
- **네비게이션**: Navigation Menu, Breadcrumb, Tabs, Accordion
- **데이터 표시**: Table, Badge, Avatar, Skeleton, Progress
- **기타**: Dropdown Menu, Tooltip, Calendar, Pagination, Sonner (Toast)

새로운 컴포넌트를 추가하려면:

```bash
pnpm dlx shadcn@latest add [component-name]
```

## 🌙 다크모드

다크모드는 `next-themes`를 사용하여 구현되어 있습니다.

```tsx
import { ThemeProvider } from "@/components/theme-provider";

// app/layout.tsx에서 사용
<ThemeProvider>{children}</ThemeProvider>;
```

## 🧪 테스트

Vitest와 React Testing Library가 설정되어 있습니다.

```bash
# 테스트 실행
pnpm test

# Watch 모드
pnpm test:watch

# 커버리지
pnpm test:coverage
```

## 🔧 Next.js 특수 파일

템플릿에는 Next.js App Router의 특수 파일들이 포함되어 있습니다:

- **`app/error.tsx`** - 세그먼트별 에러 바운더리
- **`app/global-error.tsx`** - 전역 에러 바운더리 (루트 레이아웃 에러 포함)
- **`app/loading.tsx`** - 로딩 UI (Suspense 경계)
- **`app/not-found.tsx`** - 404 페이지
- **`app/global-not-found.tsx`** - 전역 404 페이지 (experimental)
- **`app/template.tsx`** - 템플릿 (상태 미유지 레이아웃)

각 파일의 용도와 사용법은 Next.js 공식 문서를 참고하세요.

## 🔧 설정 파일

- **`tsconfig.json`** - TypeScript 설정
- **`tailwind.config.ts`** - Tailwind CSS 설정 (v4는 CSS 기반)
- **`.prettierrc`** - Prettier 설정
- **`eslint.config.mjs`** - ESLint 설정
- **`components.json`** - shadcn/ui 설정

## 📚 추가 리소스

- [Next.js 문서](https://nextjs.org/docs)
- [shadcn/ui 문서](https://ui.shadcn.com)
- [Tailwind CSS 문서](https://tailwindcss.com)
- [TypeScript 문서](https://www.typescriptlang.org)

## 🤝 기여하기

이 템플릿을 개선하고 싶으시다면 Pull Request를 환영합니다!

## 📄 라이선스

MIT
