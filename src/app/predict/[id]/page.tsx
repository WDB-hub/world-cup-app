'use client'

import { useState, use } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChevronLeft, Minus, Plus, Trophy } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'

// 模拟数据 (Mock Data)
const mockMatches = {
  "1": { home: '阿根廷', away: '法国', time: '今天 22:00', preHome: 0, preAway: 0, hasPredicted: false },
  "2": { home: '巴西', away: '德国', time: '明天 02:00', preHome: 2, preAway: 1, hasPredicted: true },
  "3": { home: '英格兰', away: '葡萄牙', time: '周六 22:00', preHome: 0, preAway: 0, hasPredicted: false },
}

export default function PredictPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const resolvedParams = use(params)
  const matchId = resolvedParams.id
  
  const match = mockMatches[matchId as keyof typeof mockMatches]
  
  const [homeScore, setHomeScore] = useState(match?.preHome || 0)
  const [awayScore, setAwayScore] = useState(match?.preAway || 0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!match) {
    return (
      <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex flex-col items-center justify-center">
        <h2 className="text-xl font-bold mb-4">找不到该比赛</h2>
        <Link href="/" className={buttonVariants({ variant: "default" })}>返回大厅</Link>
      </div>
    )
  }

  const resultText = homeScore > awayScore 
    ? `${match.home} 胜` 
    : homeScore < awayScore 
      ? `${match.away} 胜` 
      : '平局'

  const handleSubmit = () => {
    setIsSubmitting(true)
    // 模拟网络请求
    setTimeout(() => {
      toast.success('预测已成功保存！', {
        description: `你的预测是：${match.home} ${homeScore} : ${awayScore} ${match.away}`
      })
      router.push('/')
    }, 800)
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-xl">
        <div className="mb-6 flex items-center">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="mr-2">
            <ChevronLeft className="h-6 w-6" />
          </Button>
          <h1 className="text-2xl font-bold tracking-tight">提交比分预测</h1>
        </div>

        <Card className="shadow-lg border-t-4 border-t-primary">
          <CardHeader className="text-center pb-2">
            <CardDescription className="font-medium text-primary flex items-center justify-center gap-2">
              <Trophy className="h-4 w-4" /> 
              {match.time} 开赛
            </CardDescription>
            <CardTitle className="text-xl mt-2 font-normal text-slate-500">
              请选择你预测的最终比分
            </CardTitle>
          </CardHeader>
          
          <CardContent className="pt-8 pb-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 px-4 md:px-12">
              {/* 主队 */}
              <div className="flex flex-col items-center">
                <div className="text-2xl font-bold mb-6">{match.home}</div>
                <div className="flex items-center gap-4 bg-slate-100 p-2 rounded-2xl">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-12 w-12 rounded-xl"
                    onClick={() => setHomeScore(Math.max(0, homeScore - 1))}
                  >
                    <Minus className="h-6 w-6" />
                  </Button>
                  <div className="w-16 text-center text-5xl font-black">{homeScore}</div>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-12 w-12 rounded-xl"
                    onClick={() => setHomeScore(homeScore + 1)}
                  >
                    <Plus className="h-6 w-6" />
                  </Button>
                </div>
              </div>

              {/* VS */}
              <div className="text-3xl font-black text-slate-300">VS</div>

              {/* 客队 */}
              <div className="flex flex-col items-center">
                <div className="text-2xl font-bold mb-6">{match.away}</div>
                <div className="flex items-center gap-4 bg-slate-100 p-2 rounded-2xl">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-12 w-12 rounded-xl"
                    onClick={() => setAwayScore(Math.max(0, awayScore - 1))}
                  >
                    <Minus className="h-6 w-6" />
                  </Button>
                  <div className="w-16 text-center text-5xl font-black">{awayScore}</div>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-12 w-12 rounded-xl"
                    onClick={() => setAwayScore(awayScore + 1)}
                  >
                    <Plus className="h-6 w-6" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <p className="text-slate-500 mb-2">你的赛果预测</p>
              <div className="inline-block px-6 py-2 bg-primary/10 text-primary font-bold rounded-full text-lg">
                {resultText}
              </div>
            </div>
          </CardContent>

          <CardFooter className="bg-slate-50 flex flex-col pt-6 border-t gap-4">
            <Button 
              size="lg" 
              className="w-full text-lg h-14" 
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? '保存中...' : '确认提交预测'}
            </Button>
            <p className="text-sm text-slate-500 text-center">
              规则：猜中胜负得 3 分，完全猜中比分得 5 分
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
