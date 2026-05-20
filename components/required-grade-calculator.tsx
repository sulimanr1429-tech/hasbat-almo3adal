"use client"

import { useState } from "react"
import { ArrowRight, Target, Sparkles, AlertCircle, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface RequiredGradeCalculatorProps {
  onBack: () => void
}

export function RequiredGradeCalculator({ onBack }: RequiredGradeCalculatorProps) {
  const [currentGrade, setCurrentGrade] = useState("")
  const [targetPercentage, setTargetPercentage] = useState("")
  const [result, setResult] = useState<{
    required: number
    possible: boolean
    message: string
  } | null>(null)

  const calculateRequired = () => {
    const current = parseFloat(currentGrade) || 0
    const target = parseFloat(targetPercentage) || 0
    
    // Validate inputs
    if (current < 0 || current > 60) {
      alert("درجة أعمال السنة الحالية يجب أن تكون بين 0 و 60")
      return
    }
    if (target < 0 || target > 100) {
      alert("النسبة المطلوبة يجب أن تكون بين 0 و 100")
      return
    }

    // Required = Target - Current (since total = yearWork + finalExam)
    const required = target - current
    
    let possible = true
    let message = ""
    
    if (required <= 0) {
      possible = true
      message = "مبروك! أنت بالفعل حققت هدفك! استمر في التميز 🎉"
    } else if (required > 40) {
      possible = false
      message = "للأسف هذه النسبة غير قابلة للتحقيق. حاول وضع هدف أقل والاجتهاد في المرات القادمة 💪"
    } else if (required >= 35) {
      possible = true
      message = "تحتاج مجهوداً كبيراً! ابدأ المذاكرة من الآن وركز جيداً 📚"
    } else if (required >= 25) {
      possible = true
      message = "هدف قابل للتحقيق بالمذاكرة الجيدة. أنت تستطيع! 💪"
    } else {
      possible = true
      message = "ممتاز! هدفك قريب جداً. القليل من المجهود يكفي ⭐"
    }

    setResult({ required: Math.max(0, required), possible, message })
  }

  const reset = () => {
    setCurrentGrade("")
    setTargetPercentage("")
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
          <h1 className="text-2xl font-bold text-foreground">كم أحتاج؟</h1>
          <p className="text-muted-foreground text-sm">احسب الدرجة المطلوبة في النهائي</p>
        </div>
      </div>

      {/* Target Icon */}
      <div className="flex justify-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-success to-success/70 rounded-3xl flex items-center justify-center shadow-xl shadow-success/25">
          <Target className="w-10 h-10 text-success-foreground" />
        </div>
      </div>

      {/* Input Form */}
      <Card className="p-6 mb-6">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="currentGrade" className="text-base font-semibold">
              درجة أعمال السنة الحالية
            </Label>
            <div className="relative">
              <Input
                id="currentGrade"
                type="number"
                min="0"
                max="60"
                value={currentGrade}
                onChange={(e) => setCurrentGrade(e.target.value)}
                placeholder="أدخل درجتك الحالية"
                className="h-14 text-lg text-center rounded-xl pr-4 pl-16"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                / 60
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="targetPercentage" className="text-base font-semibold">
              النسبة المطلوبة
            </Label>
            <div className="relative">
              <Input
                id="targetPercentage"
                type="number"
                min="0"
                max="100"
                value={targetPercentage}
                onChange={(e) => setTargetPercentage(e.target.value)}
                placeholder="أدخل النسبة المستهدفة"
                className="h-14 text-lg text-center rounded-xl pr-4 pl-16"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                %
              </span>
            </div>
          </div>

          {/* Quick Select Buttons */}
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">اختيار سريع:</p>
            <div className="flex flex-wrap gap-2">
              {[95, 90, 85, 80, 75, 70].map((percentage) => (
                <Button
                  key={percentage}
                  variant="outline"
                  size="sm"
                  onClick={() => setTargetPercentage(percentage.toString())}
                  className={`rounded-full ${targetPercentage === percentage.toString() ? "bg-primary text-primary-foreground" : ""}`}
                >
                  {percentage}%
                </Button>
              ))}
            </div>
          </div>

          <Button
            onClick={calculateRequired}
            className="w-full h-14 text-lg font-bold rounded-xl bg-gradient-to-l from-success to-success/80"
            disabled={!currentGrade || !targetPercentage}
          >
            احسب الدرجة المطلوبة
          </Button>
        </div>
      </Card>

      {/* Result Card */}
      {result && (
        <Card className={`p-6 animate-in fade-in slide-in-from-bottom-4 duration-500 ${
          result.possible ? "border-success/30" : "border-destructive/30"
        }`}>
          <div className="text-center mb-6">
            <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4 ${
              result.possible ? "bg-success/20" : "bg-destructive/20"
            }`}>
              {result.possible ? (
                <CheckCircle className="w-10 h-10 text-success" />
              ) : (
                <AlertCircle className="w-10 h-10 text-destructive" />
              )}
            </div>
            
            {result.required > 0 && result.possible && (
              <>
                <p className="text-muted-foreground mb-2">تحتاج في الاختبار النهائي</p>
                <h2 className="text-5xl font-bold text-foreground mb-2">
                  {result.required.toFixed(1)}
                </h2>
                <p className="text-muted-foreground">من 40 درجة</p>
              </>
            )}
            
            {result.required <= 0 && (
              <h2 className="text-2xl font-bold text-success">
                هدفك متحقق!
              </h2>
            )}
            
            {!result.possible && (
              <h2 className="text-2xl font-bold text-destructive">
                غير قابل للتحقيق
              </h2>
            )}
          </div>

          {/* Motivational Message */}
          <div className={`p-4 rounded-xl flex items-start gap-3 ${
            result.possible ? "bg-success/10" : "bg-destructive/10"
          }`}>
            <Sparkles className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
              result.possible ? "text-success" : "text-destructive"
            }`} />
            <p className={`text-sm leading-relaxed ${
              result.possible ? "text-success" : "text-destructive"
            }`}>
              {result.message}
            </p>
          </div>

          <Button
            variant="outline"
            onClick={reset}
            className="w-full h-12 rounded-xl mt-6"
          >
            حساب جديد
          </Button>
        </Card>
      )}
    </div>
  )
}
