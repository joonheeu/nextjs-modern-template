"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Icons } from "@/components/icons";

export function ButtonExample() {
  const [variant, setVariant] = useState<
    "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  >("default");
  const [size, setSize] = useState<"default" | "sm" | "lg" | "icon">("default");
  const [disabled, setDisabled] = useState(false);
  const [withIcon, setWithIcon] = useState(false);

  return (
    <div className="space-y-8 p-8">
      <section>
        <h2 className="mb-4 font-bold text-2xl">Button 컴포넌트</h2>
        <Card>
          <CardHeader>
            <CardTitle>컨트롤</CardTitle>
            <CardDescription>
              속성을 변경하여 버튼을 커스터마이징하세요
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="gap-4 grid grid-cols-2">
              <div className="space-y-2">
                <Label>Variant</Label>
                <Select
                  value={variant}
                  onValueChange={(value: any) => setVariant(value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Default</SelectItem>
                    <SelectItem value="destructive">Destructive</SelectItem>
                    <SelectItem value="outline">Outline</SelectItem>
                    <SelectItem value="secondary">Secondary</SelectItem>
                    <SelectItem value="ghost">Ghost</SelectItem>
                    <SelectItem value="link">Link</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Size</Label>
                <Select
                  value={size}
                  onValueChange={(value: any) => setSize(value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Default</SelectItem>
                    <SelectItem value="sm">Small</SelectItem>
                    <SelectItem value="lg">Large</SelectItem>
                    <SelectItem value="icon">Icon</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="disabled"
                checked={disabled}
                onCheckedChange={setDisabled}
              />
              <Label htmlFor="disabled">Disabled</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="withIcon"
                checked={withIcon}
                onCheckedChange={setWithIcon}
              />
              <Label htmlFor="withIcon">With Icon</Label>
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <h3 className="mb-4 font-semibold text-xl">결과</h3>
        <div className="flex flex-wrap items-center gap-4">
          <Button variant={variant} size={size} disabled={disabled}>
            {withIcon && <Icons.Home className="mr-2 w-4 h-4" />}
            Click me
          </Button>
        </div>
      </section>

      <section>
        <h3 className="mb-4 font-semibold text-xl">모든 Variant</h3>
        <div className="flex flex-wrap gap-4">
          <Button variant="default">Default</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
      </section>

      <section>
        <h3 className="mb-4 font-semibold text-xl">모든 Size</h3>
        <div className="flex flex-wrap items-center gap-4">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon">
            <Icons.Settings className="w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}
