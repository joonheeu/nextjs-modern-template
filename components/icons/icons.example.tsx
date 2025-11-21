/**
 * Icons 사용 예시
 * 이 파일은 참고용이며, 실제 프로젝트에서는 삭제해도 됩니다.
 */

import { Icons, toIconVariable, Actions, Navigation } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function IconsExample() {
  return (
    <div className="space-y-8 p-8">
      <section>
        <h2 className="mb-4 font-bold text-2xl">컴포넌트 형태 사용</h2>
        <div className="flex items-center gap-4">
          <Icons.Home className="w-6 h-6" />
          <Icons.User className="w-6 h-6" />
          <Icons.Search className="w-6 h-6" />
          <Icons.Settings className="w-6 h-6" />
        </div>
        <p className="mt-2 text-muted-foreground text-sm">
          <code className="bg-muted px-1.5 py-0.5 rounded text-xs">
            &lt;Icons.Home /&gt;
          </code>{" "}
          형태로 사용
        </p>
      </section>

      <section>
        <h2 className="mb-4 font-bold text-2xl">변수 형태 사용</h2>
        <div className="flex items-center gap-4">
          {(() => {
            const HomeIcon = toIconVariable("Home");
            const UserIcon = toIconVariable("User");
            const SearchIcon = toIconVariable("Search");
            const SettingsIcon = toIconVariable("Settings");
            return (
              <>
                {HomeIcon && <HomeIcon className="w-6 h-6" />}
                {UserIcon && <UserIcon className="w-6 h-6" />}
                {SearchIcon && <SearchIcon className="w-6 h-6" />}
                {SettingsIcon && <SettingsIcon className="w-6 h-6" />}
              </>
            );
          })()}
        </div>
        <p className="mt-2 text-muted-foreground text-sm">
          <code className="bg-muted px-1.5 py-0.5 rounded text-xs">
            toIconVariable("Home")
          </code>{" "}
          형태로 사용
        </p>
      </section>

      <section>
        <h2 className="mb-4 font-bold text-2xl">Button과 함께 사용</h2>
        <div className="flex gap-4">
          <Button>
            <Icons.Home className="mr-2 w-4 h-4" />
            Home
          </Button>
          <Button variant="outline">
            <Icons.Search className="mr-2 w-4 h-4" />
            Search
          </Button>
          <Button variant="ghost">
            <Icons.Settings className="mr-2 w-4 h-4" />
            Settings
          </Button>
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-bold text-2xl">동적 아이콘 사용</h2>
        <div className="flex gap-4">
          {(["Home", "User", "Settings"] as const).map((iconName) => {
            const Icon = Icons[iconName];
            if (!Icon) return null;
            return <Icon key={iconName} className="w-6 h-6" />;
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-bold text-2xl">그룹 사용</h2>
        <div className="flex items-center gap-4">
          <Actions.Search className="w-6 h-6" />
          <Actions.Plus className="w-6 h-6" />
          <Navigation.Home className="w-6 h-6" />
          <Navigation.Menu className="w-6 h-6" />
        </div>
        <p className="mt-2 text-muted-foreground text-sm">
          <code className="bg-muted px-1.5 py-0.5 rounded text-xs">
            &lt;Actions.Search /&gt;
          </code>{" "}
          형태로 그룹을 통해 사용 (권장)
        </p>
      </section>
    </div>
  );
}
