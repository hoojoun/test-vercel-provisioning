"use client";

import { useState } from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    CheckCircle,
    AlertCircle,
    Save,
    TestTube,
    X,
    PowerOff,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ProvisioningModal({
    app,
    onConfirm,
    onCancel,
    onProvisioningToggle,
}) {
    const [configData, setConfigData] = useState(app.config || {});
    const [validationErrors, setValidationErrors] = useState({});
    const [isValidating, setIsValidating] = useState(false);
    const [isValid, setIsValid] = useState(false);
    const { toast } = useToast();

    const getConfigFields = (appId) => {
        const configFields = {
            slack: ["oauth2_token"],
            aws: ["scim_endpoint", "scim_token"],
            naverworks: ["client_id", "secret", "domain_id"],
            kakaowork: ["token"],
            googleworkspace: ["service_account_json"],
        };
        return configFields[appId] || [];
    };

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
        };
        return labels[field] || field;
    };

    const handleInputChange = (field, value) => {
        setConfigData((prev) => ({ ...prev, [field]: value }));
        // Clear validation error for this field
        if (validationErrors[field]) {
            setValidationErrors((prev) => ({ ...prev, [field]: null }));
        }
    };

    const validateConfig = async () => {
        setIsValidating(true);
        const errors = {};
        const configFields = getConfigFields(app.id);

        // Simulate validation
        configFields.forEach((field) => {
            if (!configData[field] || configData[field].trim() === "") {
                errors[field] = "필수 입력 항목입니다";
            }
        });

        // Simulate API validation
        await new Promise((resolve) => setTimeout(resolve, 1000));

        if (configData.api_token && configData.api_token.length < 10) {
            errors.api_token = "API 토큰이 너무 짧습니다";
        }

        setValidationErrors(errors);
        setIsValid(Object.keys(errors).length === 0);
        setIsValidating(false);

        if (Object.keys(errors).length === 0) {
            toast({
                title: "유효성 검사 완료",
                description: "모든 설정이 유효합니다.",
            });
        }
    };

    const handleSave = () => {
        if (!isValid) return;
        onConfirm(configData);
        toast({
            title: "프로비저닝 설정 완료",
            description: `${app.name} 애플리케이션이 성공적으로 프로비저닝되었습니다.`,
        });
    };

    const handleDisable = () => {
        onProvisioningToggle(app.id, false);
        onCancel();
        toast({
            title: "프로비저닝 비활성화",
            description: `${app.name} 애플리케이션이 비활성화되었습니다.`,
        });
    };

    const configFields = getConfigFields(app.id);
    const isActive = app.provisioned && app.status === "active";

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-4xl mx-4 max-h-[90vh] overflow-hidden">
                <CardHeader className="border-b">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <span className="text-2xl">{app.icon}</span>
                            <div>
                                <CardTitle>
                                    {app.name} 프로비저닝 설정
                                </CardTitle>
                                <CardDescription>
                                    필수 데이터를 입력하고 유효성을 검사하세요
                                </CardDescription>
                            </div>
                        </div>
                        <Button variant="ghost" size="sm" onClick={onCancel}>
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                </CardHeader>

                <CardContent className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {configFields.map((field) => (
                                <div key={field} className="space-y-2">
                                    <Label htmlFor={field}>
                                        {getFieldLabel(field)}
                                    </Label>
                                    {field === "service_account_json" ? (
                                        <textarea
                                            id={field}
                                            value={configData[field] || ""}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    field,
                                                    e.target.value
                                                )
                                            }
                                            className={`min-h-32 w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                                                validationErrors[field]
                                                    ? "border-red-500"
                                                    : "border-gray-300"
                                            }`}
                                            placeholder="Service Account JSON 파일 내용을 붙여넣으세요"
                                            rows={8}
                                        />
                                    ) : field.includes("secret") ||
                                      field.includes("token") ||
                                      field.includes("oauth2") ? (
                                        <Input
                                            id={field}
                                            type="password"
                                            value={configData[field] || ""}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    field,
                                                    e.target.value
                                                )
                                            }
                                            className={
                                                validationErrors[field]
                                                    ? "border-red-500"
                                                    : ""
                                            }
                                            placeholder={`${getFieldLabel(
                                                field
                                            )}을 입력하세요`}
                                        />
                                    ) : field.includes("url") ||
                                      field.includes("endpoint") ? (
                                        <Input
                                            id={field}
                                            type="url"
                                            value={configData[field] || ""}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    field,
                                                    e.target.value
                                                )
                                            }
                                            className={
                                                validationErrors[field]
                                                    ? "border-red-500"
                                                    : ""
                                            }
                                            placeholder="https://example.com"
                                        />
                                    ) : field.includes("email") ? (
                                        <Input
                                            id={field}
                                            type="email"
                                            value={configData[field] || ""}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    field,
                                                    e.target.value
                                                )
                                            }
                                            className={
                                                validationErrors[field]
                                                    ? "border-red-500"
                                                    : ""
                                            }
                                            placeholder="admin@example.com"
                                        />
                                    ) : (
                                        <Input
                                            id={field}
                                            value={configData[field] || ""}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    field,
                                                    e.target.value
                                                )
                                            }
                                            className={
                                                validationErrors[field]
                                                    ? "border-red-500"
                                                    : ""
                                            }
                                            placeholder={`${getFieldLabel(
                                                field
                                            )}을 입력하세요`}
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

                        {isValid && (
                            <div className="flex items-center space-x-2 text-green-600 bg-green-50 p-3 rounded-lg">
                                <CheckCircle className="h-5 w-5" />
                                <span className="font-medium">
                                    모든 설정이 유효합니다. 프로비저닝을
                                    활성화할 수 있습니다.
                                </span>
                            </div>
                        )}
                    </div>
                </CardContent>

                <div className="border-t p-6">
                    <div className="flex justify-end space-x-3">
                        <Button
                            onClick={validateConfig}
                            disabled={isValidating}
                            variant="outline"
                        >
                            <TestTube className="h-4 w-4 mr-2" />
                            {isValidating ? "검증 중..." : "유효성 검사"}
                        </Button>

                        <Button
                            onClick={handleSave}
                            disabled={!isValid}
                            className="bg-green-600 hover:bg-green-700"
                        >
                            <Save className="h-4 w-4 mr-2" />
                            {app.provisioned
                                ? "설정 저장"
                                : "프로비저닝 활성화"}
                        </Button>

                        <Button
                            onClick={handleDisable}
                            disabled={!isActive}
                            variant="destructive"
                        >
                            <PowerOff className="h-4 w-4 mr-2" />
                            비활성화
                        </Button>

                        <Button variant="outline" onClick={onCancel}>
                            취소
                        </Button>
                    </div>
                </div>
            </Card>
        </div>
    );
}
