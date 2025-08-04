"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UserPlus, UserMinus, Save } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function MainSettings() {
  const [onboardingSettings, setOnboardingSettings] = useState({
    autoProvision: true,
    tempPasswordLength: 12,
    tempPasswordExpiry: 24,
    sendWelcomeEmail: true,
  })

  const [offboardingSettings, setOffboardingSettings] = useState({
    autoDeprovision: true,
    backupData: true,
    revokeAccess: true,
    notifyManagers: true,
    gracePeriod: 7,
  })

  const { toast } = useToast()

  const handleOnboardingSave = () => {
    toast({
      title: "온보딩 설정 저장됨",
      description: "온보딩 설정이 성공적으로 저장되었습니다.",
    })
  }

  const handleOffboardingSave = () => {
    toast({
      title: "오프보딩 설정 저장됨",
      description: "오프보딩 설정이 성공적으로 저장되었습니다.",
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">메인 설정</h1>
          <p className="text-gray-600">온보딩 및 오프보딩 기본 설정을 관리합니다.</p>
        </div>

        <Tabs defaultValue="onboarding" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="onboarding">온보딩 설정</TabsTrigger>
            <TabsTrigger value="offboarding">오프보딩 설정</TabsTrigger>
          </TabsList>

          <TabsContent value="onboarding">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <UserPlus className="h-5 w-5" />
                  <span>온보딩 기본 설정</span>
                </CardTitle>
                <CardDescription>새 사용자 온보딩 시 기본 설정을 구성합니다</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <Label>자동 프로비저닝</Label>
                        <p className="text-sm text-gray-600">새 사용자 생성 시 자동으로 모든 앱에 프로비저닝</p>
                      </div>
                      <Switch
                        checked={onboardingSettings.autoProvision}
                        onCheckedChange={(checked) =>
                          setOnboardingSettings((prev) => ({ ...prev, autoProvision: checked }))
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <Label>환영 이메일 발송</Label>
                        <p className="text-sm text-gray-600">온보딩 완료 시 환영 이메일 자동 발송</p>
                      </div>
                      <Switch
                        checked={onboardingSettings.sendWelcomeEmail}
                        onCheckedChange={(checked) =>
                          setOnboardingSettings((prev) => ({ ...prev, sendWelcomeEmail: checked }))
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>임시 비밀번호 길이</Label>
                      <Input
                        type="number"
                        value={onboardingSettings.tempPasswordLength}
                        onChange={(e) =>
                          setOnboardingSettings((prev) => ({
                            ...prev,
                            tempPasswordLength: Number.parseInt(e.target.value),
                          }))
                        }
                        min="8"
                        max="32"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>임시 비밀번호 만료 시간 (시간)</Label>
                      <Input
                        type="number"
                        value={onboardingSettings.tempPasswordExpiry}
                        onChange={(e) =>
                          setOnboardingSettings((prev) => ({
                            ...prev,
                            tempPasswordExpiry: Number.parseInt(e.target.value),
                          }))
                        }
                        min="1"
                        max="168"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Button onClick={handleOnboardingSave} className="w-full md:w-auto">
                    <Save className="h-4 w-4 mr-2" />
                    온보딩 설정 저장
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="offboarding">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <UserMinus className="h-5 w-5" />
                    <span>오프보딩 기본 설정</span>
                  </CardTitle>
                  <CardDescription>사용자 오프보딩 시 기본 설정을 구성합니다</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>자동 디프로비저닝</Label>
                      <p className="text-sm text-gray-600">사용자 비활성화 시 자동으로 모든 앱에서 제거</p>
                    </div>
                    <Switch
                      checked={offboardingSettings.autoDeprovision}
                      onCheckedChange={(checked) =>
                        setOffboardingSettings((prev) => ({ ...prev, autoDeprovision: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>데이터 백업</Label>
                      <p className="text-sm text-gray-600">오프보딩 전 사용자 데이터 자동 백업</p>
                    </div>
                    <Switch
                      checked={offboardingSettings.backupData}
                      onCheckedChange={(checked) =>
                        setOffboardingSettings((prev) => ({ ...prev, backupData: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>접근 권한 즉시 취소</Label>
                      <p className="text-sm text-gray-600">오프보딩 시 모든 접근 권한 즉시 취소</p>
                    </div>
                    <Switch
                      checked={offboardingSettings.revokeAccess}
                      onCheckedChange={(checked) =>
                        setOffboardingSettings((prev) => ({ ...prev, revokeAccess: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>관리자 알림</Label>
                      <p className="text-sm text-gray-600">오프보딩 완료 시 관리자에게 알림</p>
                    </div>
                    <Switch
                      checked={offboardingSettings.notifyManagers}
                      onCheckedChange={(checked) =>
                        setOffboardingSettings((prev) => ({ ...prev, notifyManagers: checked }))
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>유예 기간 (일)</Label>
                    <Input
                      type="number"
                      value={offboardingSettings.gracePeriod}
                      onChange={(e) =>
                        setOffboardingSettings((prev) => ({ ...prev, gracePeriod: Number.parseInt(e.target.value) }))
                      }
                      min="0"
                      max="30"
                    />
                    <p className="text-xs text-gray-500">오프보딩 후 데이터 완전 삭제까지의 유예 기간</p>
                  </div>

                  <Button onClick={handleOffboardingSave} className="w-full">
                    <Save className="h-4 w-4 mr-2" />
                    오프보딩 설정 저장
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>오프보딩 체크리스트</CardTitle>
                  <CardDescription>오프보딩 시 수행할 작업들을 확인합니다</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">모든 애플리케이션에서 계정 비활성화</span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">접근 권한 및 토큰 취소</span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">개인 데이터 백업 생성</span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">관리자 및 팀원에게 알림</span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">유예 기간 후 데이터 완전 삭제</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
