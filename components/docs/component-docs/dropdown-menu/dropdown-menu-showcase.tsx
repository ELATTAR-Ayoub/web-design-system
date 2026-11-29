"use client";

import { useState } from "react";

import { Bell, LogOut, Palette, Settings, ShieldCheck, Wallet } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Icon } from "@/components/ui/icon";
import { Kbd } from "@/components/ui/kbd";

export function DropdownMenuShowcase() {
  const [notifyOnDrops, setNotifyOnDrops] = useState(true);
  const [appearance, setAppearance] = useState("system");

  return (
    <div className="flex w-full max-w-md items-center justify-between gap-4 rounded-lg bg-muted px-3 py-2">
      <p className="type-small text-muted-foreground">Signed in</p>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="glyph-xl">
            <Avatar size="sm" data-optical-icon>
              <AvatarFallback className="type-number-sm">VW</AvatarFallback>
            </Avatar>
            <span className="text-foreground">voidwing</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-64">
          <DropdownMenuLabel>
            <span className="block text-foreground">voidwing</span>
            <span className="type-small optical-mark optical-xs mt-1 text-muted-foreground">
              <Icon icon={ShieldCheck} size="xs" tone="success" />
              Verified · Rank 24
            </span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <Icon icon={Wallet} size="sm" tone="subtle" />
              Wallet
              <DropdownMenuShortcut>
                <Kbd>⌘W</Kbd>
              </DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem disabled disabledReason="Settle your balance first.">
              Transfer funds
            </DropdownMenuItem>
            <DropdownMenuCheckboxItem
              checked={notifyOnDrops}
              onCheckedChange={setNotifyOnDrops}
            >
              <Icon icon={Bell} size="sm" tone="subtle" />
              Notify on price drops
            </DropdownMenuCheckboxItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <Icon icon={Settings} size="sm" tone="subtle" />
                Preferences
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuLabel>
                  <span className="optical-mark optical-xs">
                    <Icon icon={Palette} size="xs" tone="subtle" />
                    Appearance
                  </span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup value={appearance} onValueChange={setAppearance}>
                  <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <Icon icon={LogOut} size="sm" tone="inherit" />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
