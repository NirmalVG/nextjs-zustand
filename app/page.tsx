"use client"
import { Button } from "@/components/ui/button"
import useCounter from "@/lib/store"

export default function Home() {
  const count = useCounter((state) => state.count)
  const increment = useCounter((state) => state.increment)
  const decrement = useCounter((state) => state.decrement)
  return (
    <div className="text-center">
      <h1 className="text-6xl">Counter: {count}</h1>
      <div className="flex justify-center gap-6">
        <Button onClick={increment} className="bg-amber-200">
          Increment
        </Button>
        <Button onClick={decrement} className="bg-amber-200">
          Decrement
        </Button>
      </div>
    </div>
  )
}
