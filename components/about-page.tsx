"use client"

import { ArrowRight, GraduationCap, User, UserCheck, School, Code } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface AboutPageProps {
  onBack: () => void
}

export function AboutPage({ onBack }: AboutPageProps) {
  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button
          variant="outline"
          size="icon"
          onClick={onBack}
          className="rounded-xl w-12 h-12 border-2"
        >
          <ArrowRight className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">عن التطبيق</h1>
          <p className="text-muted-foreground text-sm">معلومات المشروع والمطور</p>
        </div>
      </div>

      {/* App Logo */}
      <div className="flex justify-center mb-8">
        <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-3xl flex items-center justify-center shadow-xl shadow-primary/25">
          <GraduationCap className="w-12 h-12 text-primary-foreground" />
        </div>
      </div>

      {/* App Info */}
      <Card className="p-6 mb-6">
        <h2 className="text-xl font-bold text-foreground mb-4 text-center">
          حاسبة المعدل الثانوي
        </h2>
        <p className="text-muted-foreground text-center leading-relaxed">
          تطبيق يساعد طلاب المرحلة الثانوية على حساب النسبة النهائية بسهولة ويسر، 
          كما يمكنهم من معرفة الدرجة المطلوبة في الاختبار النهائي للوصول إلى النسبة المستهدفة.
        </p>
      </Card>

      {/* Credits */}
      <div className="space-y-4">
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
              <User className="w-7 h-7 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">إعداد الطالب</p>
              <p className="font-bold text-foreground text-lg">سليمان أحمد الفيفي</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-success/10 rounded-2xl flex items-center justify-center">
              <UserCheck className="w-7 h-7 text-success" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">إشراف المعلم</p>
              <p className="font-bold text-foreground text-lg">أحمد زيدان الحربي</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-warning/10 rounded-2xl flex items-center justify-center">
              <School className="w-7 h-7 text-warning" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">المدرسة</p>
              <p className="font-bold text-foreground text-lg">الثانوية بالنبهانية</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center">
              <Code className="w-7 h-7 text-accent" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">المسار</p>
              <p className="font-bold text-foreground text-lg">علوم الحاسب والهندسة</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center">
        <p className="text-sm text-muted-foreground">
          مشروع تخرج للمرحلة الثانوية
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          الإصدار 1.0.0
        </p>
      </div>
    </div>
  )
}
