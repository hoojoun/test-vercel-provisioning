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
import { Switch } from "@/components/ui/switch";
import { Save, UserPlus, Edit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function OnboardingOffboardingSettings({
    onComplete,
}: {
    onComplete?: (completed: boolean) => void;
}) {
    const [settings, setSettings] = useState({
        defaultPassword: "",
        confirmPassword: "",
        createAccountIfNotExists: true,
    });
    const [isSaving, setIsSaving] = useState(false);
    const [isSaved, setIsSaved] = useState(false);
    const [errors, setErrors] = useState({
        password: "",
        confirmPassword: "",
    });

    const { toast } = useToast();

    const validateForm = () => {
        const newErrors = {
            password: "",
            confirmPassword: "",
        };

        if (!settings.defaultPassword) {
            newErrors.password = "기본 비밀번호를 입력해주세요.";
        } else if (settings.defaultPassword.length < 6) {
            newErrors.password = "비밀번호는 최소 6자 이상이어야 합니다.";
        }

        if (!isSaved && settings.defaultPassword !== settings.confirmPassword) {
            newErrors.confirmPassword = "비밀번호가 일치하지 않습니다.";
        }

        setErrors(newErrors);
        return !newErrors.password && !newErrors.confirmPassword;
    };

    const handleSave = () => {
        if (!validateForm()) {
            return;
        }

        setIsSaving(true);

        // 실제 저장 로직을 시뮬레이션
        setTimeout(() => {
            toast({
                title: "설정 저장됨",
                description: "온보딩 설정이 성공적으로 저장되었습니다.",
            });
            setIsSaving(false);
            setIsSaved(true);
            setSettings((prev) => ({ ...prev, confirmPassword: "" }));

            // 온보딩 완료 상태 전달
            if (onComplete) {
                onComplete(true);
            }
        }, 1000);
    };

    const handleEdit = () => {
        setIsSaved(false);
        setSettings((prev) => ({
            ...prev,
            defaultPassword: "",
            confirmPassword: "",
        }));
        setErrors({ password: "", confirmPassword: "" });

        // 온보딩 미완료 상태 전달
        if (onComplete) {
            onComplete(false);
        }
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                        <UserPlus className="h-5 w-5" />
                        <span>온보딩 기본 설정</span>
                    </CardTitle>
                    <CardDescription>
                        새 사용자 온보딩 시 기본 설정을 구성합니다.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>기본 비밀번호</Label>
                                <Input
                                    type="password"
                                    value={settings.defaultPassword}
                                    onChange={(e) => {
                                        setSettings((prev) => ({
                                            ...prev,
                                            defaultPassword: e.target.value,
                                        }));
                                        if (errors.password) {
                                            setErrors((prev) => ({
                                                ...prev,
                                                password: "",
                                            }));
                                        }
                                    }}
                                    placeholder={
                                        isSaved
                                            ? "저장된 비밀번호"
                                            : "새 사용자에게 적용할 기본 비밀번호 입력"
                                    }
                                    disabled={isSaving || isSaved}
                                    className={
                                        errors.password ? "border-red-500" : ""
                                    }
                                />
                                {errors.password && (
                                    <p className="text-sm text-red-500">
                                        {errors.password}
                                    </p>
                                )}
                                <p className="text-xs text-gray-500">
                                    {isSaved
                                        ? "저장된 비밀번호입니다. 수정하려면 수정 버튼을 클릭하세요."
                                        : "새로 생성되는 사용자 계정에 이 비밀번호가 적용됩니다."}
                                </p>
                            </div>
                        </div>

                        {!isSaved && (
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label>비밀번호 확인</Label>
                                    <Input
                                        type="password"
                                        value={settings.confirmPassword}
                                        onChange={(e) => {
                                            setSettings((prev) => ({
                                                ...prev,
                                                confirmPassword: e.target.value,
                                            }));
                                            if (errors.confirmPassword) {
                                                setErrors((prev) => ({
                                                    ...prev,
                                                    confirmPassword: "",
                                                }));
                                            }
                                        }}
                                        placeholder="비밀번호를 다시 입력해주세요"
                                        disabled={isSaving}
                                        className={
                                            errors.confirmPassword
                                                ? "border-red-500"
                                                : ""
                                        }
                                    />
                                    {errors.confirmPassword && (
                                        <p className="text-sm text-red-500">
                                            {errors.confirmPassword}
                                        </p>
                                    )}
                                    <p className="text-xs text-gray-500">
                                        비밀번호를 한 번 더 입력하여 확인합니다.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="pt-4 flex justify-end">
                        {isSaved ? (
                            <Button
                                onClick={handleEdit}
                                variant="outline"
                                className="w-full md:w-auto cursor-pointer"
                            >
                                <Edit className="h-4 w-4 mr-2" />
                                수정
                            </Button>
                        ) : (
                            <Button
                                onClick={handleSave}
                                className="w-full md:w-auto cursor-pointer"
                                disabled={isSaving}
                            >
                                <Save className="h-4 w-4 mr-2" />
                                {isSaving ? "저장 중..." : "설정 저장"}
                            </Button>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
