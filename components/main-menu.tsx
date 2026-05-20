"use client"

import { Calculator, Target, Info, Hash, Moon, Sun, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

type Screen = "welcome" | "main" | "percentage" | "required" | "about" | "calculator"

interface MainMenuProps {
  onNavigate: (screen: Screen) => void
  lastResult: { percentage: number; grade: string } | null
}

export function MainMenu({ onNavigate, lastResult }: MainMenuProps) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const menuItems = [
    {
      id: "percentage" as Screen,
      title: "حساب النسبة النهائية",
      description: "احسب نسبتك من درجات السنة والاختبار",
      icon: Calculator,
      gradient: "from-primary to-accent",
    },
    {
      id: "required" as Screen,
      title: "كم أحتاج؟",
      description: "اعرف الدرجة المطلوبة للوصول لهدفك",
      icon: Target,
      gradient: "from-success to-success/70",
    },
    {
      id: "calculator" as Screen,
      title: "آلة حاسبة",
      description: "آلة حاسبة بسيطة للعمليات الأساسية",
      icon: Hash,
      gradient: "from-warning to-warning/70",
    },
    {
      id: "about" as Screen,
      title: "عن التطبيق",
      description: "معلومات عن التطبيق والمطور",
      icon: Info,
      gradient: "from-muted-foreground to-muted-foreground/70",
    },
  ]

  return (
    <div className="min-h-screen p-6 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">الصفحة الرئيسية</h1>
          <p className="text-muted-foreground text-sm">اختر الخدمة المطلوبة</p>
        </div>
        
        {/* Theme Toggle */}
        {mounted && (
          <Button
            variant="outline"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-xl w-12 h-12 border-2"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </Button>
        )}
      </div>

      {/* Last Result Card */}
      {lastResult && (
        <Card className="p-4 mb-6 bg-gradient-to-l from-primary/10 to-accent/10 border-primary/20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">آخر نتيجة محفوظة</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-foreground">{lastResult.percentage}%</span>
                <span className="text-sm text-primary font-medium">{lastResult.grade}</span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Menu Grid */}
      <div className="grid gap-4">
        {menuItems.map((item, index) => (
          <Card
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className="p-4 cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] border-2 hover:border-primary/30 animate-in fade-in slide-in-from-bottom-4"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-lg`}>
                <item.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-foreground text-lg">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                <span className="text-muted-foreground rotate-180">←</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
