"use client"

import { useState, useEffect } from "react"
import { WelcomeScreen } from "@/components/welcome-screen"
import { MainMenu } from "@/components/main-menu"
import { PercentageCalculator } from "@/components/percentage-calculator"
import { RequiredGradeCalculator } from "@/components/required-grade-calculator"
import { AboutPage } from "@/components/about-page"
import { SimpleCalculator } from "@/components/simple-calculator"

type Screen = "welcome" | "main" | "percentage" | "required" | "about" | "calculator"

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("welcome")
  const [isAnimating, setIsAnimating] = useState(false)
  const [lastResult, setLastResult] = useState<{ percentage: number; grade: string } | null>(null)

  // Load last result from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("lastResult")
    if (saved) {
      setLastResult(JSON.parse(saved))
    }
  }, [])

  // Save result to localStorage
  const saveResult = (result: { percentage: number; grade: string }) => {
    setLastResult(result)
    localStorage.setItem("lastResult", JSON.stringify(result))
  }

  const navigateTo = (screen: Screen) => {
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentScreen(screen)
      setIsAnimating(false)
    }, 300)
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case "welcome":
        return <WelcomeScreen onStart={() => navigateTo("main")} />
      case "main":
        return <MainMenu onNavigate={navigateTo} lastResult={lastResult} />
      case "percentage":
        return (
          <PercentageCalculator 
            onBack={() => navigateTo("main")} 
            onSaveResult={saveResult}
          />
        )
      case "required":
        return <RequiredGradeCalculator onBack={() => navigateTo("main")} />
      case "about":
        return <AboutPage onBack={() => navigateTo("main")} />
      case "calculator":
        return <SimpleCalculator onBack={() => navigateTo("main")} />
      default:
        return <WelcomeScreen onStart={() => navigateTo("main")} />
    }
  }

  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <div 
        className={`transition-all duration-300 ease-in-out ${
          isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        {renderScreen()}
      </div>
    </main>
  )
}
