"use client"

import { useState } from "react"
import { ArrowRight, Delete, Equal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface SimpleCalculatorProps {
  onBack: () => void
}

export function SimpleCalculator({ onBack }: SimpleCalculatorProps) {
  const [display, setDisplay] = useState("0")
  const [previousValue, setPreviousValue] = useState<number | null>(null)
  const [operation, setOperation] = useState<string | null>(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit)
      setWaitingForOperand(false)
    } else {
      setDisplay(display === "0" ? digit : display + digit)
    }
  }

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.")
      setWaitingForOperand(false)
      return
    }
    if (!display.includes(".")) {
      setDisplay(display + ".")
    }
  }

  const clear = () => {
    setDisplay("0")
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      let result = 0

      switch (operation) {
        case "+":
          result = currentValue + inputValue
          break
        case "-":
          result = currentValue - inputValue
          break
        case "×":
          result = currentValue * inputValue
          break
        case "÷":
          result = inputValue !== 0 ? currentValue / inputValue : 0
          break
        default:
          result = inputValue
      }

      setDisplay(String(result))
      setPreviousValue(result)
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
  }

  const calculate = () => {
    if (!operation || previousValue === null) return

    const inputValue = parseFloat(display)
    let result = 0

    switch (operation) {
      case "+":
        result = previousValue + inputValue
        break
      case "-":
        result = previousValue - inputValue
        break
      case "×":
        result = previousValue * inputValue
        break
      case "÷":
        result = inputValue !== 0 ? previousValue / inputValue : 0
        break
      default:
        result = inputValue
    }

    setDisplay(String(result))
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(true)
  }

  const toggleSign = () => {
    const value = parseFloat(display)
    setDisplay(String(-value))
  }

  const percentage = () => {
    const value = parseFloat(display)
    setDisplay(String(value / 100))
  }

  const buttonClass = "h-16 text-xl font-semibold rounded-2xl transition-all duration-200 active:scale-95"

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
          <h1 className="text-2xl font-bold text-foreground">آلة حاسبة</h1>
          <p className="text-muted-foreground text-sm">آلة حاسبة بسيطة</p>
        </div>
      </div>

      <Card className="p-4">
        {/* Display */}
        <div className="bg-secondary rounded-2xl p-6 mb-4">
          <div className="text-left" dir="ltr">
            {operation && previousValue !== null && (
              <p className="text-muted-foreground text-sm mb-1">
                {previousValue} {operation}
              </p>
            )}
            <p className="text-4xl font-bold text-foreground truncate">
              {display}
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-3">
          {/* Row 1 */}
          <Button
            variant="secondary"
            className={buttonClass}
            onClick={clear}
          >
            C
          </Button>
          <Button
            variant="secondary"
            className={buttonClass}
            onClick={toggleSign}
          >
            +/-
          </Button>
          <Button
            variant="secondary"
            className={buttonClass}
            onClick={percentage}
          >
            %
          </Button>
          <Button
            className={`${buttonClass} bg-warning text-warning-foreground hover:bg-warning/90`}
            onClick={() => performOperation("÷")}
          >
            ÷
          </Button>

          {/* Row 2 */}
          <Button
            variant="outline"
            className={buttonClass}
            onClick={() => inputDigit("7")}
          >
            7
          </Button>
          <Button
            variant="outline"
            className={buttonClass}
            onClick={() => inputDigit("8")}
          >
            8
          </Button>
          <Button
            variant="outline"
            className={buttonClass}
            onClick={() => inputDigit("9")}
          >
            9
          </Button>
          <Button
            className={`${buttonClass} bg-warning text-warning-foreground hover:bg-warning/90`}
            onClick={() => performOperation("×")}
          >
            ×
          </Button>

          {/* Row 3 */}
          <Button
            variant="outline"
            className={buttonClass}
            onClick={() => inputDigit("4")}
          >
            4
          </Button>
          <Button
            variant="outline"
            className={buttonClass}
            onClick={() => inputDigit("5")}
          >
            5
          </Button>
          <Button
            variant="outline"
            className={buttonClass}
            onClick={() => inputDigit("6")}
          >
            6
          </Button>
          <Button
            className={`${buttonClass} bg-warning text-warning-foreground hover:bg-warning/90`}
            onClick={() => performOperation("-")}
          >
            -
          </Button>

          {/* Row 4 */}
          <Button
            variant="outline"
            className={buttonClass}
            onClick={() => inputDigit("1")}
          >
            1
          </Button>
          <Button
            variant="outline"
            className={buttonClass}
            onClick={() => inputDigit("2")}
          >
            2
          </Button>
          <Button
            variant="outline"
            className={buttonClass}
            onClick={() => inputDigit("3")}
          >
            3
          </Button>
          <Button
            className={`${buttonClass} bg-warning text-warning-foreground hover:bg-warning/90`}
            onClick={() => performOperation("+")}
          >
            +
          </Button>

          {/* Row 5 */}
          <Button
            variant="outline"
            className={`${buttonClass} col-span-2`}
            onClick={() => inputDigit("0")}
          >
            0
          </Button>
          <Button
            variant="outline"
            className={buttonClass}
            onClick={inputDecimal}
          >
            .
          </Button>
          <Button
            className={`${buttonClass} bg-primary text-primary-foreground hover:bg-primary/90`}
            onClick={calculate}
          >
            =
          </Button>
        </div>
      </Card>
    </div>
  )
}
