"use client"

import { useState } from "react"
import { ArrowRight, Calculator, Award, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"

interface PercentageCalculatorProps {
  onBack: () => void
  onSaveResult: (result: { percentage: number; grade: string }) => void
}

export function PercentageCalculator({ onBack, onSaveResult }: PercentageCalculatorProps) {
  const [yearWork, setYearWork] = useState("")
  const [finalExam, setFinalExam] = useState("")
  const [result, setResult] = useState<{
    percentage: number
    grade: string
    color: string
  } | null>(null)

  const calculatePercentage = () => {
    const yearWorkNum = parseFloat(yearWork) || 0
    const finalExamNum = parseFloat(finalExam) || 0
    
    // Validate inputs
    if (yearWorkNum < 0 || yearWorkNum > 60) {
      alert("درجة أعمال السنة يجب أن تكون بين 0 و 60")
      return
    }
    if (finalExamNum < 0 || finalExamNum > 40) {
      alert("درجة الاختبار النهائي يجب أن تكون بين 0 و 40")
      return
    }

    const percentage = yearWorkNum + finalExamNum
    
    let grade = ""
    let color = ""
    
    if (percentage >= 95) {
      grade = "ممتاز مرتفع"
      color = "success"
    } else if (percentage >= 90) {
      grade = "ممتاز"
      color = "success"
    } else if (percentage >= 80) {
      grade = "جيد جداً"
      color = "success"
    } else if (percentage >= 70) {
      grade = "جيد"
      color = "warning"
    } else {
      grade = "يحتاج تحسين"
      color = "destructive"
    }

    setResult({ percentage, grade, color })
    onSaveResult({ percentage, grade })
  }

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return "bg-success"
    if (percentage >= 70) return "bg-warning"
    return "bg-destructive"
  }

  const reset = () => {
    setYearWork("")
    setFinalExam("")
    setResult(null)
  }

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
          <h1 className="text-2xl font-bold text-foreground">حساب النسبة النهائية</h1>
          <p className="text-muted-foreground text-sm">أدخل درجاتك لحساب النسبة</p>
        </div>
      </div>

      {/* Calculator Icon */}
      <div className="flex justify-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-3xl flex items-center justify-center shadow-xl shadow-primary/25">
          <Calculator className="w-10 h-10 text-primary-foreground" />
        </div>
      </div>

      {/* Input Form */}
      <Card className="p-6 mb-6">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="yearWork" className="text-base font-semibold">
              درجة أعمال السنة
            </Label>
            <div className="relative">
              <Input
                id="yearWork"
                type="number"
                min="0"
                max="60"
                value={yearWork}
                onChange={(e) => setYearWork(e.target.value)}
                placeholder="أدخل الدرجة"
                className="h-14 text-lg text-center rounded-xl pr-4 pl-16"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                / 60
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="finalExam" className="text-base font-semibold">
              درجة الاختبار النهائي
            </Label>
            <div className="relative">
              <Input
                id="finalExam"
                type="number"
                min="0"
                max="40"
                value={finalExam}
                onChange={(e) => setFinalExam(e.target.value)}
                placeholder="أدخل الدرجة"
                className="h-14 text-lg text-center rounded-xl pr-4 pl-16"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                / 40
              </span>
            </div>
          </div>

          <Button
            onClick={calculatePercentage}
            className="w-full h-14 text-lg font-bold rounded-xl bg-gradient-to-l from-primary to-accent"
            disabled={!yearWork || !finalExam}
          >
            احسب النسبة
          </Button>
        </div>
      </Card>

      {/* Result Card */}
      {result && (
        <Card className="p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="text-center mb-6">
            <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-4 ${
              result.color === "success" ? "bg-success/20" : 
              result.color === "warning" ? "bg-warning/20" : "bg-destructive/20"
            }`}>
              <Award className={`w-12 h-12 ${
                result.color === "success" ? "text-success" : 
                result.color === "warning" ? "text-warning" : "text-destructive"
              }`} />
            </div>
            <h2 className="text-5xl font-bold text-foreground mb-2">
              {result.percentage}%
            </h2>
            <p className={`text-xl font-semibold ${
              result.color === "success" ? "text-success" : 
              result.color === "warning" ? "text-warning" : "text-destructive"
            }`}>
              {result.grade}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">مستوى التحصيل</span>
              <span className="font-semibold text-foreground">{result.percentage}%</span>
            </div>
            <div className="h-4 bg-secondary rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ${getProgressColor(result.percentage)}`}
                style={{ width: `${result.percentage}%` }}
              />
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-secondary rounded-xl text-center">
              <p className="text-sm text-muted-foreground">أعمال السنة</p>
              <p className="text-2xl font-bold text-foreground">{yearWork}/60</p>
            </div>
            <div className="p-4 bg-secondary rounded-xl text-center">
              <p className="text-sm text-muted-foreground">الاختبار النهائي</p>
              <p className="text-2xl font-bold text-foreground">{finalExam}/40</p>
            </div>
          </div>

          <Button
            variant="outline"
            onClick={reset}
            className="w-full h-12 rounded-xl"
          >
            حساب جديد
          </Button>
        </Card>
      )}
    </div>
  )
}
