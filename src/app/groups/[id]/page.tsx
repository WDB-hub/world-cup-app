'use client'

import { use } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChevronLeft, Share2, Medal, UserCircle, Trophy } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

// 模拟数据 (Mock Data)
const mockGroup = {
  id: "1",
  name: "办公室摸鱼竞猜群",
  inviteCode: "WC2026-FSH8A",
  members: [
    { id: 101, nickname: "老板", points: 155, exactHits: 5, correctResults: 12 },
    { id: 102, nickname: "预测大师_001", points: 125, exactHits: 3, correctResults: 10 },
    { id: 103, nickname: "懂球帝老王", points: 110, exactHits: 2, correctResults: 9 },
    { id: 104, nickname: "只看帅哥", points: 85, exactHits: 1, correctResults: 7 },
    { id: 105, nickname: "重在参与", points: 40, exactHits: 0, correctResults: 4 },
  ]
}

export default function GroupLeaderboardPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  // 在实际应用中，我们会用 params.id 去拉取真实的群组数据
  // const resolvedParams = use(params)
  
  const handleCopyInvite = () => {
    navigator.clipboard.writeText(mockGroup.inviteCode)
    toast.success('邀请码已复制！', {
      description: '赶快发送给好友，邀请他们加入竞猜吧'
    })
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        
        {/* 顶部导航 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Button variant="ghost" size="icon" onClick={() => router.push('/')} className="mr-2">
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">{mockGroup.name}</h1>
              <p className="text-sm text-slate-500">{mockGroup.members.length} 位成员参与中</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={handleCopyInvite} className="hidden md:flex">
            <Share2 className="mr-2 h-4 w-4" />
            邀请好友
          </Button>
          <Button variant="outline" size="icon" onClick={handleCopyInvite} className="md:hidden">
            <Share2 className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* 左侧：前三名领奖台 (桌面端显示在左侧，移动端在上方) */}
          <Card className="md:col-span-1 bg-gradient-to-br from-slate-900 to-slate-800 text-white border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center text-xl">
                <Trophy className="mr-2 text-yellow-500" />
                群组风云榜
              </CardTitle>
              <CardDescription className="text-slate-300">
                邀请码: <span className="font-mono bg-slate-800 px-2 py-1 rounded text-white select-all">{mockGroup.inviteCode}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-4">
              {mockGroup.members.slice(0, 3).map((member, index) => (
                <div key={member.id} className="flex items-center gap-4">
                  <div className={`
                    flex items-center justify-center h-10 w-10 rounded-full font-bold text-lg
                    ${index === 0 ? 'bg-yellow-500 text-yellow-950' : 
                      index === 1 ? 'bg-slate-300 text-slate-800' : 
                      'bg-amber-700 text-orange-100'}
                  `}>
                    {index + 1}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="font-bold truncate">{member.nickname}</p>
                    <p className="text-xs text-slate-400">猜中比分 {member.exactHits} 次</p>
                  </div>
                  <div className="text-xl font-black">{member.points}</div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* 右侧：完整排行榜表格 */}
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>完整排名</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[80px]">排名</TableHead>
                    <TableHead>昵称</TableHead>
                    <TableHead className="text-right hidden sm:table-cell">胜平负</TableHead>
                    <TableHead className="text-right hidden sm:table-cell">完美比分</TableHead>
                    <TableHead className="text-right text-primary font-bold">总积分</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockGroup.members.map((member, index) => (
                    <TableRow key={member.id} className={index === 1 ? 'bg-primary/5' : ''}>
                      <TableCell className="font-medium">
                        {index < 3 ? (
                          <Medal className={`h-5 w-5 ${
                            index === 0 ? 'text-yellow-500' : 
                            index === 1 ? 'text-slate-400' : 
                            'text-amber-600'
                          }`} />
                        ) : (
                          <span className="pl-2">{index + 1}</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <UserCircle className="h-5 w-5 text-slate-400 hidden sm:block" />
                          <span className="font-medium truncate max-w-[100px] sm:max-w-none">
                            {member.nickname}
                            {index === 1 && <span className="ml-2 text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">我</span>}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right hidden sm:table-cell">{member.correctResults}场</TableCell>
                      <TableCell className="text-right hidden sm:table-cell">{member.exactHits}场</TableCell>
                      <TableCell className="text-right font-bold text-lg">{member.points}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  )
}
