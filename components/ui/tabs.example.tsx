"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  toIconVariable,
  Navigation,
  LayoutGroup,
  Files,
} from "@/components/icons";

export function TabsExample() {
  const [defaultValue, setDefaultValue] = useState("account");
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">(
    "horizontal"
  );

  return (
    <div className="space-y-8 p-8">
      <section>
        <h2 className="mb-4 font-bold text-2xl">Tabs 컴포넌트</h2>
        <Card>
          <CardHeader>
            <CardTitle>컨트롤</CardTitle>
            <CardDescription>
              속성을 변경하여 Tabs를 커스터마이징하세요
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Default Tab</Label>
              <select
                className="bg-background px-3 py-2 border border-input rounded-md w-full"
                value={defaultValue}
                onChange={(e) => setDefaultValue(e.target.value)}
              >
                <option value="account">Account</option>
                <option value="password">Password</option>
                <option value="settings">Settings</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>Orientation</Label>
              <select
                className="bg-background px-3 py-2 border border-input rounded-md w-full"
                value={orientation}
                onChange={(e) => setOrientation(e.target.value as any)}
              >
                <option value="horizontal">Horizontal</option>
                <option value="vertical">Vertical</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <h3 className="mb-4 font-semibold text-xl">결과</h3>
        <Tabs
          defaultValue={defaultValue}
          orientation={orientation}
          className="w-full"
        >
          <TabsList
            className={orientation === "vertical" ? "flex-col h-auto" : ""}
          >
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="account" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Account</CardTitle>
                <CardDescription>Manage your account settings</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  This is the account tab content. You can manage your account
                  settings here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="password" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Password</CardTitle>
                <CardDescription>Change your password</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  This is the password tab content. You can change your password
                  here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="settings" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Settings</CardTitle>
                <CardDescription>Configure your settings</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  This is the settings tab content. You can configure your
                  settings here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      <section>
        <h3 className="mb-4 font-semibold text-xl">다양한 예시</h3>
        <Tabs defaultValue="overview" className="w-full">
          <TabsList>
            <TabsTrigger value="overview">
              <Navigation.Home className="mr-2 w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <LayoutGroup.BarChart3 className="mr-2 w-4 h-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="reports">
              {(() => {
                const FileIcon = toIconVariable("File") || Files.File;
                return FileIcon ? <FileIcon className="mr-2 w-4 h-4" /> : null;
              })()}
              Reports
            </TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground text-sm">
                  Overview content with icons
                </p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="analytics" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground text-sm">
                  Analytics content
                </p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="reports" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground text-sm">Reports content</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}
