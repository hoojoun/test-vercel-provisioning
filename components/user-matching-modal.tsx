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
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { RefreshCw, X, ArrowRight, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const mockUsers = [
    {
        id: 1,
        name: "김철수",
        email: "kim@company.com",
        username: "kim.cs",
        department: "개발팀",
        position: "시니어 개발자",
        status: "active",
    },
    {
        id: 2,
        name: "이영희",
        email: "lee@company.com",
        username: "lee.yh",
        department: "디자인팀",
        position: "UI/UX 디자이너",
        status: "active",
    },
    {
        id: 3,
        name: "박민수",
        email: "park@company.com",
        username: "park.ms",
        department: "개발팀",
        position: "백엔드 개발자",
        status: "active",
    },
    {
        id: 4,
        name: "정수진",
        email: "jung@company.com",
        username: "jung.sj",
        department: "마케팅팀",
        position: "마케팅 매니저",
        status: "active",
    },
    {
        id: 5,
        name: "최동욱",
        email: "choi@company.com",
        username: "choi.dw",
        department: "개발팀",
        position: "프론트엔드 개발자",
        status: "active",
    },
];

export function UserMatchingModal({ app, onConfirm, onCancel }) {
    const [isProcessing, setIsProcessing] = useState(false);
    const [matchedUsers, setMatchedUsers] = useState([]);
    const [createAccountIfNotExists, setCreateAccountIfNotExists] =
        useState(true);
    const { toast } = useToast();

    // Simulate matching logic
    const getMatchedUser = (quickflowUser) => {
        // Simulate different scenarios based on Quickflow and App existence
        const random = Math.random();

        if (random < 0.4) {
            // Scenario 1: Quickflow 존재 / App 존재
            return {
                id: `${app.id}_${quickflowUser.id}`,
                name: quickflowUser.name,
                email: quickflowUser.email,
                username: quickflowUser.username,
                matched: true,
                matchType: "EXACT",
                quickflowExists: true,
                appExists: true,
                isNewRegistration: false,
            };
        } else if (random < 0.6) {
            // Scenario 2: Quickflow 존재 / App 없음
            return {
                id: `${app.id}_${quickflowUser.id}`,
                name: quickflowUser.name,
                email: quickflowUser.email,
                username: quickflowUser.username,
                matched: false,
                matchType: "NOT_FOUND",
                quickflowExists: true,
                appExists: false,
                isNewRegistration: false,
            };
        } else if (random < 0.8) {
            // Scenario 3: Quickflow 없음 / App 존재
            return {
                id: `${app.id}_${quickflowUser.id}`,
                name: quickflowUser.name,
                email: quickflowUser.email,
                username: quickflowUser.username,
                matched: true,
                matchType: "NEW_REGISTRATION",
                quickflowExists: false,
                appExists: true,
                isNewRegistration: true,
            };
        } else {
            // Scenario 4: Quickflow 없음 / App 없음
            return {
                id: `${app.id}_${quickflowUser.id}`,
                name: quickflowUser.name,
                email: quickflowUser.email,
                username: quickflowUser.username,
                matched: false,
                matchType: "NOT_FOUND",
                quickflowExists: false,
                appExists: false,
                isNewRegistration: false,
            };
        }
    };

    const handleStartMatching = () => {
        const allMatches = mockUsers.map((user) => ({
            quickflowUser: user,
            appUser: getMatchedUser(user),
            selected: true,
        }));

        // Filter results based on conditions
        const filteredMatches = allMatches.filter((match) => {
            const { quickflowExists, appExists, isNewRegistration } =
                match.appUser;

            // Case 1: Quickflow 존재 / App 존재 → 그대로 나옴
            if (quickflowExists && appExists) {
                return true;
            }

            // Case 2: Quickflow 존재 / App 없음 → 나오지 않음
            if (quickflowExists && !appExists) {
                return false;
            }

            // Case 3: Quickflow 없음 / App 존재 → 계정생성 체크시 나옴
            if (!quickflowExists && appExists) {
                return createAccountIfNotExists;
            }

            // Case 4: Quickflow 없음 / App 없음 → 계정생성 체크 안할 시 나오지 않음
            if (!quickflowExists && !appExists) {
                return false;
            }

            return false;
        });

        setMatchedUsers(filteredMatches);
    };

    const handleToggleUser = (index) => {
        setMatchedUsers((prev) =>
            prev.map((match, i) =>
                i === index ? { ...match, selected: !match.selected } : match
            )
        );
    };

    const handleConfirm = async () => {
        const selectedMatches = matchedUsers.filter((match) => match.selected);

        if (selectedMatches.length === 0) {
            toast({
                title: "사용자를 선택해주세요",
                description: "동기화할 사용자를 먼저 선택해주세요.",
                variant: "destructive",
            });
            return;
        }

        setIsProcessing(true);

        setTimeout(() => {
            onConfirm(selectedMatches);
            toast({
                title: "동기화 시작",
                description: `${selectedMatches.length}명의 사용자를 ${app.name}에 동기화합니다.`,
            });
            setIsProcessing(false);
        }, 1000);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-6xl mx-4 max-h-[90vh] overflow-hidden">
                <CardHeader className="border-b">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <span className="text-2xl">{app.icon}</span>
                            <div>
                                <CardTitle>
                                    Quickflow ↔ {app.name} 사용자 매칭
                                </CardTitle>
                                <CardDescription>
                                    사용자를 매칭하고 동기화할 사용자를
                                    선택하세요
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
                        {/* Match Settings */}
                        <div className="bg-gray-50 p-6 rounded-lg border">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-8">
                                    <div className="flex items-center space-x-3">
                                        <div className="text-sm text-gray-600">
                                            매치 조건
                                        </div>
                                        <div className="text-sm font-medium text-gray-900">
                                            이메일
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-3">
                                        <div className="space-y-1">
                                            <div className="text-sm font-medium text-gray-900">
                                                Quickflow에 없는 계정 생성
                                            </div>
                                            <div className="text-xs text-gray-600">
                                                동기화 시 Quickflow에 없는
                                                계정이 발견되면 자동으로
                                                생성됩니다.
                                            </div>
                                        </div>
                                        <Switch
                                            checked={createAccountIfNotExists}
                                            onCheckedChange={
                                                setCreateAccountIfNotExists
                                            }
                                        />
                                    </div>
                                </div>

                                <Button
                                    onClick={handleStartMatching}
                                    className="bg-blue-600 hover:bg-blue-700"
                                >
                                    매칭 시작
                                </Button>
                            </div>
                        </div>

                        {/* User Matching Results */}
                        {matchedUsers.length > 0 && (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-semibold">
                                        매칭 결과
                                    </h3>
                                    <Badge
                                        variant="default"
                                        className="bg-green-500"
                                    >
                                        {
                                            matchedUsers.filter(
                                                (m) => m.selected
                                            ).length
                                        }
                                        명 선택됨
                                    </Badge>
                                </div>

                                <div className="space-y-3">
                                    {matchedUsers.map((match, index) => (
                                        <div
                                            key={index}
                                            className="border rounded-lg p-4 bg-white"
                                        >
                                            <div className="flex items-center space-x-4">
                                                <input
                                                    type="checkbox"
                                                    checked={match.selected}
                                                    onChange={() =>
                                                        handleToggleUser(index)
                                                    }
                                                    className="rounded"
                                                />

                                                {/* Quickflow User */}
                                                <div className="flex-1">
                                                    <div className="text-sm font-medium text-gray-500 mb-1">
                                                        Quickflow
                                                    </div>
                                                    <div className="space-y-1">
                                                        <div className="font-medium">
                                                            {
                                                                match
                                                                    .quickflowUser
                                                                    .name
                                                            }
                                                        </div>
                                                        <div className="text-sm text-gray-600">
                                                            {
                                                                match
                                                                    .quickflowUser
                                                                    .email
                                                            }
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Arrow */}
                                                <div className="flex flex-col items-center">
                                                    <ArrowRight className="h-5 w-5 text-gray-400" />
                                                    <Badge
                                                        variant="outline"
                                                        className="mt-1 text-xs"
                                                    >
                                                        {
                                                            match.appUser
                                                                .matchType
                                                        }
                                                    </Badge>
                                                </div>

                                                {/* App User */}
                                                <div className="flex-1">
                                                    <div className="text-sm font-medium text-gray-500 mb-1">
                                                        {app.name}
                                                    </div>
                                                    <div className="space-y-1">
                                                        <div className="font-medium">
                                                            {match.appUser.name}
                                                        </div>
                                                        <div className="text-sm text-gray-600">
                                                            {
                                                                match.appUser
                                                                    .email
                                                            }
                                                        </div>
                                                        {match.appUser
                                                            .isNewRegistration && (
                                                            <div className="text-xs text-blue-600 font-medium">
                                                                신규 등록 예정
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Match Status */}
                                                <div className="flex items-center">
                                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {matchedUsers.length === 0 && (
                            <div className="text-center py-12 text-gray-500">
                                <div className="text-lg mb-2">
                                    매칭을 시작하세요
                                </div>
                                <div className="text-sm">
                                    매치 조건을 선택하고 "매칭 시작" 버튼을
                                    클릭하세요
                                </div>
                            </div>
                        )}
                    </div>
                </CardContent>

                <div className="border-t p-6">
                    <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-600">
                            {matchedUsers.length > 0 && (
                                <>
                                    총 {matchedUsers.length}명 매칭됨 •{" "}
                                    {
                                        matchedUsers.filter((m) => m.selected)
                                            .length
                                    }
                                    명 선택됨
                                </>
                            )}
                        </div>
                        <div className="flex space-x-3">
                            <Button
                                variant="outline"
                                onClick={onCancel}
                                disabled={isProcessing}
                            >
                                취소
                            </Button>
                            <Button
                                onClick={handleConfirm}
                                disabled={
                                    matchedUsers.filter((m) => m.selected)
                                        .length === 0 || isProcessing
                                }
                                className="bg-green-600 hover:bg-green-700"
                            >
                                {isProcessing ? (
                                    <>
                                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                                        처리 중...
                                    </>
                                ) : (
                                    `동기화 시작 (${
                                        matchedUsers.filter((m) => m.selected)
                                            .length
                                    }명)`
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
}
