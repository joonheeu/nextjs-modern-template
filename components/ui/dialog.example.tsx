"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Icons } from "@/components/icons";

export function DialogExample() {
  const [open, setOpen] = useState(false);
  const [showDescription, setShowDescription] = useState(true);
  const [showFooter, setShowFooter] = useState(true);

  return (
    <div className="space-y-8 p-8">
      <section>
        <h2 className="mb-4 font-bold text-2xl">Dialog 컴포넌트</h2>
        <div className="rounded-lg border p-4 space-y-4">
          <div className="flex items-center space-x-2">
            <Switch id="showDescription" checked={showDescription} onCheckedChange={setShowDescription} />
            <Label htmlFor="showDescription">Show Description</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="showFooter" checked={showFooter} onCheckedChange={setShowFooter} />
            <Label htmlFor="showFooter">Show Footer</Label>
          </div>
        </div>
      </section>

      <section>
        <h3 className="mb-4 font-semibold text-xl">결과</h3>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>Open Dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Profile</DialogTitle>
              {showDescription && (
                <DialogDescription>
                  Make changes to your profile here. Click save when you're done.
                </DialogDescription>
              )}
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input id="name" defaultValue="John Doe" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="username" className="text-right">
                  Username
                </Label>
                <Input id="username" defaultValue="@johndoe" className="col-span-3" />
              </div>
            </div>
            {showFooter && (
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setOpen(false)}>Save changes</Button>
              </DialogFooter>
            )}
          </DialogContent>
        </Dialog>
      </section>

      <section>
        <h3 className="mb-4 font-semibold text-xl">다양한 예시</h3>
        <div className="flex flex-wrap gap-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Simple Dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Simple Dialog</DialogTitle>
                <DialogDescription>This is a simple dialog without footer</DialogDescription>
              </DialogHeader>
              <p className="text-sm text-muted-foreground">Dialog content goes here</p>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Icons.Settings className="mr-2 h-4 w-4" />
                Settings Dialog
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Settings</DialogTitle>
                <DialogDescription>Configure your settings</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Notifications</Label>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Dark Mode</Label>
                  <Switch />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline">Cancel</Button>
                <Button>Save</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </section>
    </div>
  );
}

