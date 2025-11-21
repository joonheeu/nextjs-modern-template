"use client";

import { IconsExample } from "@/components/icons/icons.example";
import { ButtonExample } from "@/components/ui/button.example";
import { InputExample } from "@/components/ui/input.example";
import { CardExample } from "@/components/ui/card.example";
import { DialogExample } from "@/components/ui/dialog.example";
import { TabsExample } from "@/components/ui/tabs.example";
import { Button } from "@/components/ui/button";
import { Navigation, Files, Feedback } from "@/components/icons";
import { Separator } from "@/components/ui/separator";

const examples = [
  {
    id: "icons",
    title: "아이콘 (Icons)",
    component: IconsExample,
    description: "lucide-react 아이콘을 별칭으로 사용하는 방법",
  },
  {
    id: "button",
    title: "버튼 (Button)",
    component: ButtonExample,
    description: "다양한 variant와 size를 가진 버튼 컴포넌트",
  },
  {
    id: "input",
    title: "입력 필드 (Input)",
    component: InputExample,
    description: "텍스트 입력을 위한 Input 컴포넌트",
  },
  {
    id: "card",
    title: "카드 (Card)",
    component: CardExample,
    description: "콘텐츠를 담는 Card 컴포넌트",
  },
  {
    id: "dialog",
    title: "다이얼로그 (Dialog)",
    component: DialogExample,
    description: "모달 다이얼로그 컴포넌트",
  },
  {
    id: "tabs",
    title: "탭 (Tabs)",
    component: TabsExample,
    description: "탭 네비게이션 컴포넌트",
  },
];

export default function ExamplesPage() {
  return (
    <div className="bg-background min-h-screen">
      <div className="top-0 z-50 sticky bg-background/95 supports-[backdrop-filter]:bg-background/60 backdrop-blur border-b">
        <div className="flex justify-between items-center px-4 h-16 container">
          <div className="flex items-center gap-2">
            <Files.File className="w-6 h-6" />
            <h1 className="font-bold text-xl">컴포넌트 예시</h1>
          </div>
          <Button variant="outline" size="sm" asChild>
            <a href="/">
              <Navigation.ArrowLeft className="mr-2 w-4 h-4" />
              홈으로
            </a>
          </Button>
        </div>
      </div>

      <div className="mx-auto px-4 py-8 container">
        <div className="space-y-2 mb-8">
          <p className="text-muted-foreground">
            템플릿에 포함된 컴포넌트들의 사용 예시를 확인할 수 있습니다. 각
            예시는 인터랙티브하게 속성을 변경하고 실시간으로 결과를 확인할 수
            있습니다.
          </p>
        </div>

        <div className="space-y-16">
          {examples.map((example, index) => {
            const Component = example.component;
            return (
              <section
                key={example.id}
                id={example.id}
                className="scroll-mt-16"
              >
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2">
                    <h2 className="font-bold text-3xl">{example.title}</h2>
                    <span className="bg-muted px-2 py-1 rounded-full font-medium text-muted-foreground text-xs">
                      {index + 1} / {examples.length}
                    </span>
                  </div>
                  <p className="text-muted-foreground">{example.description}</p>
                </div>
                <div className="bg-card border rounded-lg">
                  <Component />
                </div>
                {index < examples.length - 1 && <Separator className="my-8" />}
              </section>
            );
          })}
        </div>

        <div className="bg-muted/50 mt-16 p-8 border rounded-lg text-center">
          <Feedback.Info className="mx-auto mb-4 w-12 h-12 text-muted-foreground" />
          <h3 className="mb-2 font-semibold text-lg">
            더 많은 예시가 필요하신가요?
          </h3>
          <p className="text-muted-foreground text-sm">
            각 컴포넌트의{" "}
            <code className="bg-background px-1.5 py-0.5 rounded text-xs">
              *.example.tsx
            </code>{" "}
            파일을 참고하여 새로운 예시를 추가할 수 있습니다.
          </p>
        </div>
      </div>
    </div>
  );
}
