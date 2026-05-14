import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button, buttonVariants } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// 模拟数据 (Mock Data)
const mockUser = {
  nickname: '预测大师_001',
  totalPoints: 125,
  rank: 3,
}

const mockUpcomingMatches = [
  { id: 1, home: '阿根廷', away: '法国', time: '今天 22:00', hasPredicted: false },
  { id: 2, home: '巴西', away: '德国', time: '明天 02:00', hasPredicted: true, preHome: 2, preAway: 1 },
  { id: 3, home: '英格兰', away: '葡萄牙', time: '周六 22:00', hasPredicted: false },
]

const mockMyGroups = [
  { id: 1, name: '办公室摸鱼竞猜群', members: 12, myRank: 2 },
  { id: 2, name: '铁杆球迷兄弟连', members: 5, myRank: 1 },
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        
        {/* 顶部个人信息卡片 */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">世界杯预测大厅 🏆</h1>
            <p className="text-slate-500 mt-1">欢迎回来，{mockUser.nickname}</p>
          </div>
          <Card className="w-32 bg-primary text-primary-foreground border-none">
            <CardContent className="p-4 text-center">
              <div className="text-xs opacity-80">我的总积分</div>
              <div className="text-3xl font-bold">{mockUser.totalPoints}</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="matches" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="matches">热门赛事</TabsTrigger>
            <TabsTrigger value="groups">我的群组</TabsTrigger>
          </TabsList>
          
          {/* 热门赛事 Tab */}
          <TabsContent value="matches" className="space-y-4">
            <h2 className="text-xl font-semibold">即将开始</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {mockUpcomingMatches.map((match) => (
                <Card key={match.id} className="overflow-hidden">
                  <CardHeader className="bg-slate-100/50 pb-4">
                    <CardDescription className="text-center font-medium">{match.time}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6 pb-2">
                    <div className="flex items-center justify-between">
                      <div className="text-center w-1/3">
                        <div className="text-xl font-bold">{match.home}</div>
                      </div>
                      <div className="text-center w-1/3 text-2xl font-black text-slate-300">
                        VS
                      </div>
                      <div className="text-center w-1/3">
                        <div className="text-xl font-bold">{match.away}</div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="bg-slate-50 mt-4 flex justify-center py-4 border-t">
                    {match.hasPredicted ? (
                      <div className="text-center">
                        <p className="text-sm text-green-600 font-medium mb-2">✅ 已预测</p>
                        <p className="font-bold text-lg">{match.preHome} : {match.preAway}</p>
                        <Link href={`/predict/${match.id}`} className={buttonVariants({ variant: "outline", size: "sm", className: "mt-2" })}>
                          修改预测
                        </Link>
                      </div>
                    ) : (
                      <Link href={`/predict/${match.id}`} className={buttonVariants({ className: "w-full max-w-[200px]" })}>
                        立即预测
                      </Link>
                    )}
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 我的群组 Tab */}
          <TabsContent value="groups" className="space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">参与的竞猜群</h2>
              <div className="space-x-2">
                <Button variant="outline" size="sm">加入群组</Button>
                <Button size="sm">创建新群组</Button>
              </div>
            </div>
            
            <div className="grid gap-4">
              {mockMyGroups.map((group) => (
                <Link key={group.id} href={`/groups/${group.id}`} className="block">
                  <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-lg">{group.name}</CardTitle>
                      <span className="text-sm bg-slate-100 px-2 py-1 rounded-full text-slate-600">
                        {group.members} 人
                      </span>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-500">
                        我的当前排名：<span className="font-bold text-primary">第 {group.myRank} 名</span>
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>
        </Tabs>

      </div>
    </div>
  )
}
