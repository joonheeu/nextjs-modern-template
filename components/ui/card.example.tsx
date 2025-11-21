"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Icons } from "@/components/icons";

export function CardExample() {
  const [showFooter, setShowFooter] = useState(true);
  const [showDescription, setShowDescription] = useState(true);

  return (
    <div className="space-y-8 p-8">
      <section>
        <h2 className="mb-4 font-bold text-2xl">Card 컴포넌트</h2>
        <Card>
          <CardHeader>
            <CardTitle>컨트롤</CardTitle>
            <CardDescription>속성을 변경하여 Card를 커스터마이징하세요</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <Switch id="showDescription" checked={showDescription} onCheckedChange={setShowDescription} />
              <Label htmlFor="showDescription">Show Description</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="showFooter" checked={showFooter} onCheckedChange={setShowFooter} />
              <Label htmlFor="showFooter">Show Footer</Label>
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <h3 className="mb-4 font-semibold text-xl">결과</h3>
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
            {showDescription && <CardDescription>This is a card description</CardDescription>}
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              This is the card content. You can put any content here.
            </p>
          </CardContent>
          {showFooter && (
            <CardFooter className="flex justify-between">
              <Button variant="outline">Cancel</Button>
              <Button>Save</Button>
            </CardFooter>
          )}
        </Card>
      </section>

      <section>
        <h3 className="mb-4 font-semibold text-xl">다양한 예시</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Simple Card</CardTitle>
              <CardDescription>Without footer</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Simple card content</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Icons.Star className="h-5 w-5 text-yellow-500" />
                <CardTitle>With Icon</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Card with icon in header</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>With Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Card with footer actions</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full">
                <Icons.Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>
    </div>
  );
}

