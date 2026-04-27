"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { createClient } from "@//lib/supabase/client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { User } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const router = useRouter();
  const t = useTranslations("Auth");
  const supabase = createClient();

  const handleGithubSignIn = async () => {
    setIsLoading(true);
    await supabase.auth.signInWithOAuth({
      provider: "github",
      options: {
        redirectTo: `${process.env.NEXT_PUBLIC_URL}/api/auth/callback`,
      },
    });
    setIsLoading(false);
  };

  const handleEmailSignIn = async () => {
    setIsLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (!error) {
      router.push("/dashboard");
    }

    setIsLoading(false);
  };

  return (
    <Card className="border-0 shadow-xl">
      <CardHeader className="space-y-4 pb-8">
        <div className="flex justify-center">
          <User className="h-12 w-12" />
        </div>
        <div className="space-y-2 text-center">
          <CardTitle className="text-2xl">{t("loginTitle")}</CardTitle>
          <CardDescription>
            Sign in to access your proposal dashboard
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <Button
          onClick={handleGithubSignIn}
          disabled={isLoading}
          className="w-full"
          size="lg"
        >
          {t("githubButton")}
        </Button>

        {!showEmailForm ? (
          <div className="space-y-4">
            <div className="relative">
              <Separator />
              <div className="absolute inset-0 flex justify-center">
                <span className="bg-background text-muted-foreground px-2 text-sm">
                  {t("orContinueWith")}
                </span>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={() => setShowEmailForm(true)}
              className="w-full"
              size="lg"
            >
              {t("emailButton")}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative">
              <Separator />
              <div className="absolute inset-0 flex justify-center">
                <span className="bg-background text-muted-foreground px-2 text-sm">
                  {t("orContinueWith")}
                </span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={t("emailPlaceholder")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder={t("passwordPlaceholder")}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button
                onClick={handleEmailSignIn}
                disabled={isLoading || !email || !password}
                className="w-full"
                size="lg"
              >
                {t("signInButton")}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
