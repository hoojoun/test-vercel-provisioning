"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertCircle, Save, TestTube } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Settings } from "lucide-react" // Declared the Settings variable here

export function ProvisioningConfig({ applications, onUpdate }) {
  const [selectedApp, setSelectedApp] = useState(null)
  const [configData, setConfigData] = useState({})
  const [validationErrors, setValidationErrors] = useState({})
  const [isValidating, setIsValidating] = useState(false)
  const [isValid, setIsValid] = useState(false)
  const { toast } = useToast()

  const getConfigFields = (appId) => {
    const configFields = {
      slack: ["oauth2_token"],
      aws: ["scim_endpoint", "scim_token"],
      "naver-works": ["client_id", "secret", "domain_id"],
      "kakao-work": ["token"],
      "google-workspace": ["service_account_json"],
    }
    return configFields[appId] || []
  }

  const handleAppSelect = (appId) => {
    const app = applications.find((a) => a.id === appId)
    setSelectedApp(app)
    setConfigData(app.config || {})
    setValidationErrors({})
    setIsValid(false)
  }

  const handleInputChange = (field, value) => {
    setConfigData((prev) => ({ ...prev, [field]: value }))
    // Clear validation error for this field
    if (validationErrors[field]) {
      setValidationErrors((prev) => ({ ...prev, [field]: null }))
    }
  }

  const validateConfig = async () => {
    if (!selectedApp) return

    setIsValidating(true)
    const errors = {}
    const configFields = getConfigFields(selectedApp.id)

    // Simulate validation
    configFields.forEach((field) => {
      if (!configData[field] || configData[field].trim() === "") {
        errors[field] = "필수 입력 항목입니다"
      }
    })

    // Simulate API validation
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (configData.api_token && configData.api_token.length < 10) {
      errors.api_token = "API 토큰이 너무 짧습니다"
    }

    setValidationErrors(errors)
    setIsValid(Object.keys(errors).length === 0)
    setIsValidating(false)

    if (Object.keys(errors).length === 0) {
      toast({
        title: "유효성 검사 완료",
        description: "모든 설정이 유효합니다.",
      })
    }
  }

  const handleSave = () => {
    if (!isValid || !selectedApp) return

    onUpdate(selectedApp.id, configData)
    toast({
      title: "프로비저닝 설정 완료",
      description: `${selectedApp.name} 애플리케이션이 성공적으로 프로비저닝되었습니다.`,
    })
  }

  const getFieldLabel = (field) => {
    const labels = {
      oauth2_token: "OAuth2 Token",
      scim_endpoint: "SCIM Endpoint (URL)",
      scim_token: "SCIM Token",
      client_id: "Client ID",
      secret: "Secret",
      domain_id: "Domain ID",
      token: "Token",
      service_account_json: "Service Account JSON",
    }
    return labels[field] || field
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Application Selection */}
        <Card>
          <CardHeader>
            <CardTitle>애플리케이션 선택</CardTitle>
            <CardDescription>설정할 애플리케이션을 선택하세요</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {applications.map((app) => (
              <div
                key={app.id}
                className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                  selectedApp?.id === app.id ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                }`}
                onClick={() => handleAppSelect(app.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{app.icon}</span>
                    <span className="font-medium">{app.name}</span>
                  </div>
                  {app.provisioned && (
                    <Badge variant="default" className="bg-green-500">
                      설정됨
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Configuration Form */}
        <div className="lg:col-span-2">
          {selectedApp ? (
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{selectedApp.icon}</span>
                  <div>
                    <CardTitle>{selectedApp.name} 설정</CardTitle>
                    <CardDescription>필수 데이터를 입력하고 유효성을 검사하세요</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {getConfigFields(selectedApp.id).map((field) => (
                    <div key={field} className="space-y-2">
                      <Label htmlFor={field}>{getFieldLabel(field)}</Label>
                      {field === "service_account_json" ? (
                        <textarea
                          id={field}
                          value={configData[field] || ""}
                          onChange={(e) => handleInputChange(field, e.target.value)}
                          className={`min-h-32 w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                            validationErrors[field] ? "border-red-500" : "border-gray-300"
                          }`}
                          placeholder="Service Account JSON 파일 내용을 붙여넣으세요"
                          rows={6}
                        />
                      ) : field.includes("secret") || field.includes("token") || field.includes("oauth2") ? (
                        <Input
                          id={field}
                          type="password"
                          value={configData[field] || ""}
                          onChange={(e) => handleInputChange(field, e.target.value)}
                          className={validationErrors[field] ? "border-red-500" : ""}
                          placeholder={`${getFieldLabel(field)}을 입력하세요`}
                        />
                      ) : field.includes("url") || field.includes("endpoint") ? (
                        <Input
                          id={field}
                          type="url"
                          value={configData[field] || ""}
                          onChange={(e) => handleInputChange(field, e.target.value)}
                          className={validationErrors[field] ? "border-red-500" : ""}
                          placeholder="https://example.com"
                        />
                      ) : field.includes("email") ? (
                        <Input
                          id={field}
                          type="email"
                          value={configData[field] || ""}
                          onChange={(e) => handleInputChange(field, e.target.value)}
                          className={validationErrors[field] ? "border-red-500" : ""}
                          placeholder="admin@example.com"
                        />
                      ) : (
                        <Input
                          id={field}
                          value={configData[field] || ""}
                          onChange={(e) => handleInputChange(field, e.target.value)}
                          className={validationErrors[field] ? "border-red-500" : ""}
                          placeholder={`${getFieldLabel(field)}을 입력하세요`}
                        />
                      )}
                      {validationErrors[field] && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {validationErrors[field]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex space-x-3 pt-4 border-t">
                  <Button onClick={validateConfig} disabled={isValidating} variant="outline">
                    <TestTube className="h-4 w-4 mr-2" />
                    {isValidating ? "검증 중..." : "유효성 검사"}
                  </Button>

                  <Button onClick={handleSave} disabled={!isValid} className="bg-green-600 hover:bg-green-700">
                    <Save className="h-4 w-4 mr-2" />
                    프로비저닝 활성화
                  </Button>
                </div>

                {isValid && (
                  <div className="flex items-center space-x-2 text-green-600 bg-green-50 p-3 rounded-lg">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-medium">모든 설정이 유효합니다. 프로비저닝을 활성화할 수 있습니다.</span>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-64">
                <div className="text-center text-gray-500">
                  <Settings className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>설정할 애플리케이션을 선택하세요</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
