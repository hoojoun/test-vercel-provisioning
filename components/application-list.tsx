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
import { Badge } from "@/components/ui/badge";
import { Settings, RefreshCw, Clock, Plus } from "lucide-react";
import { UserMatchingModal } from "@/components/user-matching-modal";
import { ProvisioningModal } from "@/components/provisioning-modal";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface Application {
    id: string;
    name: string;
    description: string;
    icon: string;
    provisioned: boolean;
    status: "active" | "inactive";
    lastSyncTime?: string;
}

interface ApplicationListProps {
    applications: Application[];
    onProvisioningUpdate: (appId: string, config: any) => void;
    onSyncUpdate: (appId: string, syncTime: string) => void;
    onProvisioningToggle: (appId: string, enabled: boolean) => void;
    onApplicationsUpdate: (apps: Application[]) => void;
}

const availableApps: Application[] = [
    {
        id: "slack",
        name: "Slack",
        description: "팀 커뮤니케이션 플랫폼",
        icon: "💬",
        provisioned: false,
        status: "inactive",
    },
    {
        id: "aws",
        name: "AWS",
        description: "아마존 웹 서비스",
        icon: "☁️",
        provisioned: false,
        status: "inactive",
    },
    {
        id: "googleworkspace",
        name: "Google Workspace",
        description: "구글 워크스페이스",
        icon: "🔵",
        provisioned: false,
        status: "inactive",
    },
    {
        id: "naverworks",
        name: "Naver Works",
        description: "네이버 워크스 협업 플랫폼",
        icon: "🟢",
        provisioned: false,
        status: "inactive",
    },
    {
        id: "kakaowork",
        name: "Kakao Work",
        description: "카카오워크 업무용 메신저",
        icon: "💛",
        provisioned: false,
        status: "inactive",
    },
];

export function ApplicationList({
    applications,
    onProvisioningUpdate,
    onSyncUpdate,
    onProvisioningToggle,
    onApplicationsUpdate,
}: ApplicationListProps) {
    const [syncingApps, setSyncingApps] = useState(new Set<string>());
    const [showMatchingModal, setShowMatchingModal] = useState(false);
    const [showProvisioningModal, setShowProvisioningModal] = useState(false);
    const [selectedSyncApp, setSelectedSyncApp] = useState<Application | null>(
        null
    );
    const [selectedConfigApp, setSelectedConfigApp] =
        useState<Application | null>(null);
    const [showAppSelector, setShowAppSelector] = useState(false);
    const [selectedApps, setSelectedApps] = useState<Set<string>>(
        new Set(applications.map((app) => app.id))
    );

    const getStatusBadge = (provisioned: boolean, status: string) => {
        if (!provisioned) return <Badge variant="secondary">미설정</Badge>;
        if (status === "active")
            return (
                <Badge variant="default" className="bg-green-500">
                    활성
                </Badge>
            );
        return <Badge variant="destructive">비활성</Badge>;
    };

    const handleSyncClick = (app: Application) => {
        if (!app.provisioned || app.status !== "active") return;
        setSelectedSyncApp(app);
        setShowMatchingModal(true);
    };

    const handleConfigClick = (app: Application) => {
        setSelectedConfigApp(app);
        setShowProvisioningModal(true);
    };

    const handleSyncConfirm = async (matchedUsers: any) => {
        if (!selectedSyncApp) return;

        setSyncingApps((prev) => new Set([...prev, selectedSyncApp.id]));
        setShowMatchingModal(false);

        // Simulate sync process
        setTimeout(() => {
            const newSyncTime = new Date().toLocaleString("ko-KR");

            // Update the application's lastSyncTime
            onSyncUpdate(selectedSyncApp.id, newSyncTime);

            setSyncingApps((prev) => {
                const newSet = new Set(prev);
                newSet.delete(selectedSyncApp.id);
                return newSet;
            });

            setSelectedSyncApp(null);
        }, 2000);
    };

    const handleProvisioningConfirm = (config: any) => {
        if (!selectedConfigApp) return;

        onProvisioningUpdate(selectedConfigApp.id, config);
        setShowProvisioningModal(false);
        setSelectedConfigApp(null);
    };

    const handleAppSelection = (appId: string, selected: boolean) => {
        const newSelectedApps = new Set(selectedApps);
        if (selected) {
            newSelectedApps.add(appId);
        } else {
            newSelectedApps.delete(appId);
        }
        setSelectedApps(newSelectedApps);
    };

    const handleSaveAppSelection = () => {
        const selectedApplications = availableApps.filter((app) =>
            selectedApps.has(app.id)
        );
        onApplicationsUpdate(selectedApplications);
        setShowAppSelector(false);
    };

    return (
        <div className="space-y-6 pt-10">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold">지원 애플리케이션</h2>
                    <p className="text-sm text-gray-600">
                        프로비저닝할 애플리케이션을 선택하고 설정하세요
                    </p>
                </div>
                <Button
                    onClick={() => setShowAppSelector(true)}
                    variant="outline"
                    size="sm"
                >
                    <Plus className="h-4 w-4 mr-2" />앱 선택
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {applications.map((app) => {
                    const isLoading = syncingApps.has(app.id);
                    const canSync = app.provisioned && app.status === "active";
                    const displaySyncTime =
                        app.status === "active"
                            ? app.lastSyncTime || "동기화 기록 없음"
                            : "-";

                    return (
                        <Card
                            key={app.id}
                            className="hover:shadow-lg transition-shadow"
                        >
                            <CardHeader className="pb-3">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center space-x-3">
                                        <div className="text-2xl">
                                            {app.icon}
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg">
                                                {app.name}
                                            </CardTitle>
                                            <CardDescription className="text-sm">
                                                {app.description}
                                            </CardDescription>
                                        </div>
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">
                                        프로비저닝 상태
                                    </span>
                                    {getStatusBadge(
                                        app.provisioned,
                                        app.status
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                        <span>마지막 동기화</span>
                                        <div className="flex items-center space-x-1">
                                            <Clock className="h-3 w-3 text-gray-400" />
                                            <span className="text-xs text-gray-500">
                                                {displaySyncTime}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex space-x-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="flex-1 bg-transparent"
                                        onClick={() => handleConfigClick(app)}
                                    >
                                        <Settings className="h-4 w-4 mr-2" />
                                        프로비저닝 설정
                                    </Button>

                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handleSyncClick(app)}
                                        disabled={!canSync || isLoading}
                                    >
                                        <RefreshCw
                                            className={`h-4 w-4 ${
                                                isLoading ? "animate-spin" : ""
                                            }`}
                                        />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {showMatchingModal && selectedSyncApp && (
                <UserMatchingModal
                    app={selectedSyncApp}
                    onConfirm={handleSyncConfirm}
                    onCancel={() => {
                        setShowMatchingModal(false);
                        setSelectedSyncApp(null);
                    }}
                />
            )}

            {showProvisioningModal && selectedConfigApp && (
                <ProvisioningModal
                    app={selectedConfigApp}
                    onConfirm={handleProvisioningConfirm}
                    onCancel={() => {
                        setShowProvisioningModal(false);
                        setSelectedConfigApp(null);
                    }}
                    onProvisioningToggle={onProvisioningToggle}
                />
            )}

            <AlertDialog
                open={showAppSelector}
                onOpenChange={setShowAppSelector}
            >
                <AlertDialogContent className="max-w-7xl max-h-[85vh] overflow-y-auto">
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            지원할 애플리케이션 선택
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            프로비저닝을 지원할 애플리케이션을 선택하세요.
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-8">
                        {availableApps.map((app) => (
                            <div
                                key={app.id}
                                className={`p-6 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:scale-105 ${
                                    selectedApps.has(app.id)
                                        ? "border-blue-500 bg-blue-50 shadow-lg"
                                        : "border-gray-200 hover:border-gray-300 hover:shadow-md"
                                }`}
                                onClick={() =>
                                    handleAppSelection(
                                        app.id,
                                        !selectedApps.has(app.id)
                                    )
                                }
                            >
                                <div className="flex flex-col items-center space-y-4">
                                    <div className="text-4xl">{app.icon}</div>
                                    <div className="text-center">
                                        <h3 className="font-semibold text-lg">
                                            {app.name}
                                        </h3>
                                        <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                                            {app.description}
                                        </p>
                                    </div>
                                    <div
                                        className={`w-6 h-6 rounded-full border-2 transition-colors ${
                                            selectedApps.has(app.id)
                                                ? "bg-blue-500 border-blue-500"
                                                : "border-gray-300"
                                        }`}
                                    >
                                        {selectedApps.has(app.id) && (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <div className="w-3 h-3 bg-white rounded-full"></div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <AlertDialogFooter>
                        <AlertDialogCancel>취소</AlertDialogCancel>
                        <AlertDialogAction onClick={handleSaveAppSelection}>
                            저장
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
