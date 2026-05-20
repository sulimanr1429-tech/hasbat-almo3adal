"use client"

import { GraduationCap, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

interface WelcomeScreenProps {
  onStart: () => void
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-primary/10 via-background to-background">
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
      
      {/* Logo */}
      <div className="relative mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="w-28 h-28 bg-gradient-to-br from-primary to-accent rounded-3xl flex items-center justify-center shadow-xl shadow-primary/25">
          <GraduationCap className="w-14 h-14 text-primary-foreground" />
        </div>
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-warning rounded-full flex items-center justify-center animate-bounce">
          <Sparkles className="w-4 h-4 text-warning-foreground" />
        </div>
      </div>

      {/* Title */}
      <div className="text-center mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          حاسبة المعدل الثانوي
        </h1>
        <p className="text-muted-foreground text-sm">
          مشروع تخرج - مسار علوم الحاسب والهندسة
        </p>
      </div>

      {/* Info Card */}
      <div className="w-full max-w-sm bg-card rounded-2xl p-6 shadow-lg border border-border mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-secondary rounded-xl">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-lg">👨‍🎓</span>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">إعداد الطالب</p>
              <p className="font-semibold text-foreground">سليمان أحمد الفيفي</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-3 bg-secondary rounded-xl">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-lg">👨‍🏫</span>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">إشراف المعلم</p>
              <p className="font-semibold text-foreground">أحمد زيدان الحربي</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-3 bg-secondary rounded-xl">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-lg">🏫</span>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">المدرسة</p>
              <p className="font-semibold text-foreground">الثانوية بالنبهانية</p>
            </div>
          </div>
        </div>
      </div>

      {/* Start Button */}
      <Button
        onClick={onStart}
        size="lg"
        className="w-full max-w-sm h-14 text-lg font-bold rounded-2xl bg-gradient-to-l from-primary to-accent hover:opacity-90 transition-all duration-300 shadow-lg shadow-primary/25 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500"
      >
        ابدأ الآن
      </Button>
    </div>
  )
}
