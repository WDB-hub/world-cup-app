import { login } from './actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'

export default function LoginPage() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-slate-50">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight">世界杯预测挑战 🏆</CardTitle>
          <CardDescription>
            输入你的邮箱，我们将发送一个免密登录链接给你
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={login} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">邮箱地址</Label>
              <Input 
                id="email" 
                name="email" 
                type="email" 
                placeholder="name@example.com" 
                required 
              />
            </div>
            <Button type="submit" className="w-full">
              发送魔法链接 (Magic Link)
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col text-sm text-center text-slate-500">
          <p>无需繁琐的密码，直接通过邮箱验证身份</p>
          <p className="mt-2">加入好友竞猜，争夺积分榜首！</p>
        </CardFooter>
      </Card>
    </div>
  )
}
