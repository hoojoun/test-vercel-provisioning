"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings, Users, CheckCircle, Lock, AlertCircle } from "lucide-react";
import { ApplicationList } from "@/components/application-list";
import { OnboardingOffboardingSettings } from "@/components/onboarding-offboarding-settings";
import { Badge } from "@/components/ui/badge";

interface Application {
    id: string;
    name: string;
    description: string;
    icon: string;
    provisioned: boolean;
    status: "active" | "inactive";
    lastSyncTime?: string;
}

export default function Component() {
    const [applications, setApplications] = useState<Application[]>([]);
    const [onboardingCompleted, setOnboardingCompleted] = useState(false);
    const [activeTab, setActiveTab] = useState("onboarding"); // Default to onboarding tab

    const handleProvisioningUpdate = (appId: string, config: any) => {
        setApplications((prev) =>
            prev.map((app) =>
                app.id === appId
                    ? { ...app, provisioned: true, status: "active", config }
                    : app
            )
        );
    };

    const handleProvisioningToggle = (appId: string, enabled: boolean) => {
        setApplications((prev) =>
            prev.map((app) =>
                app.id === appId
                    ? {
                          ...app,
                          provisioned: enabled,
                          status: enabled ? "active" : "inactive",
                      }
                    : app
            )
        );
    };

    const handleSyncStatusUpdate = (appId: string, status: string) => {
        setApplications((prev) =>
            prev.map((app) =>
                app.id === appId ? { ...app, lastSyncTime: status } : app
            )
        );
    };

    const handleApplicationsUpdate = (newApplications: Application[]) => {
        setApplications(newApplications);
    };

    const handleOnboardingComplete = (completed: boolean) => {
        setOnboardingCompleted(completed);
    };

    const provisionedApps = applications.filter((app) => app.provisioned);

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        애플리케이션 프로비저닝 관리
                    </h1>
                    <p className="text-gray-600">
                        조직의 애플리케이션 프로비저닝을 설정하고 관리합니다.
                    </p>
                </div>

                {/* Status Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600">
                                        전체 애플리케이션
                                    </p>
                                    <p className="text-2xl font-bold">
                                        {applications.length}
                                    </p>
                                </div>
                                <Settings className="h-8 w-8 text-blue-500" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600">
                                        프로비저닝 완료
                                    </p>
                                    <p className="text-2xl font-bold text-green-600">
                                        {provisionedApps.length}
                                    </p>
                                </div>
                                <CheckCircle className="h-8 w-8 text-green-500" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600">
                                        활성 사용자
                                    </p>
                                    <p className="text-2xl font-bold">1,247</p>
                                </div>
                                <Users className="h-8 w-8 text-purple-500" />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Onboarding Settings */}
                <div className="mb-8">
                    <OnboardingOffboardingSettings
                        onComplete={handleOnboardingComplete}
                    />
                </div>

                {/* Application List with Lock */}
                <div className="relative">
                    {!onboardingCompleted && (
                        <div className="absolute inset-0 bg-white/90 z-10 rounded-lg flex items-center justify-center">
                            <div className="text-center p-6 w-full max-w-md">
                                <Lock className="h-8 w-8 text-gray-400 mx-auto mb-3" />
                                <h3 className="text-base font-medium text-gray-900 mb-2">
                                    온보딩 설정이 필요합니다
                                </h3>
                                <p className="text-sm text-gray-600 mb-3">
                                    지원 애플리케이션을 설정하기 전에 먼저
                                    온보딩 기본 설정을 완료해주세요.
                                </p>
                                <Badge variant="outline" className="text-xs">
                                    <AlertCircle className="h-3 w-3 mr-1" />
                                    온보딩 설정 완료 후 사용 가능
                                </Badge>
                            </div>
                        </div>
                    )}

                    <ApplicationList
                        applications={applications}
                        onProvisioningUpdate={handleProvisioningUpdate}
                        onProvisioningToggle={handleProvisioningToggle}
                        onSyncUpdate={handleSyncStatusUpdate}
                        onApplicationsUpdate={handleApplicationsUpdate}
                    />
                </div>
            </div>
        </div>
    );
}
