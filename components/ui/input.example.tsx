"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Icons } from "@/components/icons";

export function InputExample() {
  const [value, setValue] = useState("");
  const [disabled, setDisabled] = useState(false);
  const [withIcon, setWithIcon] = useState(false);
  const [type, setType] = useState<"text" | "email" | "password" | "number">("text");

  return (
    <div className="space-y-8 p-8">
      <section>
        <h2 className="mb-4 font-bold text-2xl">Input 컴포넌트</h2>
        <Card>
          <CardHeader>
            <CardTitle>컨트롤</CardTitle>
            <CardDescription>속성을 변경하여 Input을 커스터마이징하세요</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Type</Label>
              <select
                className="w-full rounded-md border border-input bg-background px-3 py-2"
                value={type}
                onChange={(e) => setType(e.target.value as any)}
              >
                <option value="text">Text</option>
                <option value="email">Email</option>
                <option value="password">Password</option>
                <option value="number">Number</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="disabled" checked={disabled} onCheckedChange={setDisabled} />
              <Label htmlFor="disabled">Disabled</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="withIcon" checked={withIcon} onCheckedChange={setWithIcon} />
              <Label htmlFor="withIcon">With Icon</Label>
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <h3 className="mb-4 font-semibold text-xl">결과</h3>
        <div className="space-y-2 max-w-md">
          <Label htmlFor="example-input">Example Input</Label>
          <div className="relative">
            {withIcon && (
              <Icons.Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            )}
            <Input
              id="example-input"
              type={type}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              disabled={disabled}
              className={withIcon ? "pl-9" : ""}
              placeholder="Type something..."
            />
          </div>
          {value && <p className="text-sm text-muted-foreground">Value: {value}</p>}
        </div>
      </section>

      <section>
        <h3 className="mb-4 font-semibold text-xl">다양한 예시</h3>
        <div className="space-y-4 max-w-md">
          <div className="space-y-2">
            <Label>Email</Label>
            <Input type="email" placeholder="email@example.com" />
          </div>
          <div className="space-y-2">
            <Label>Password</Label>
            <Input type="password" placeholder="Enter password" />
          </div>
          <div className="space-y-2">
            <Label>Disabled</Label>
            <Input disabled placeholder="Disabled input" />
          </div>
        </div>
      </section>
    </div>
  );
}

