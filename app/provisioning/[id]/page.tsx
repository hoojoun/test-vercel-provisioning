"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { ProvisioningConfig } from "@/components/provisioning-config"

// Mock data for applications (Zoom 제거)
const mockApplications = [
  {
    id: "slack",
    name: "Slack",
    description: "팀 커뮤니케이션 플랫폼",
    icon: "💬",
    status: "active",
    provisioned: true,
    lastSyncTime: "2024-01-15 14:30",
  },
  {
    id: "aws",
    name: "AWS",
    description: "아마존 웹 서비스",
    icon: "☁️",
    status: "active",
    provisioned: true,
    lastSyncTime: "2024-01-15 15:45",
  },
  {
    id: "naver-works",
    name: "Naver Works",
    description: "네이버 워크스 협업 플랫폼",
    icon: "🟢",
    status: "inactive",
    provisioned: false,
    lastSyncTime: null,
  },
  {
    id: "kakao-work",
    name: "Kakao Work",
    description: "카카오워크 업무용 메신저",
    icon: "💛",
    status: "active",
    provisioned: true,
    lastSyncTime: "2024-01-15 12:15",
  },
  {
    id: "google-workspace",
    name: "Google Workspace",
    description: "구글 워크스페이스",
    icon: "🔵",
    status: "active",
    provisioned: true,
    lastSyncTime: "2024-01-15 13:20",
  },
]

export default function ProvisioningPage({ params }) {
  const [applications, setApplications] = useState(mockApplications)
  const appId = params.id

  const handleProvisioningUpdate = (appId, config) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === appId ? { ...app, provisioned: true, status: "active", config } : app)),
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Button variant="ghost" onClick={() => (window.location.href = "/")} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            애플리케이션 목록으로 돌아가기
          </Button>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">프로비저닝 설정</h1>
          <p className="text-gray-600">애플리케이션별 프로비저닝 설정을 구성합니다.</p>
        </div>

        <ProvisioningConfig applications={applications} onUpdate={handleProvisioningUpdate} />
      </div>
    </div>
  )
}
