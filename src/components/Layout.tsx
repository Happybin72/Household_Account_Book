import React from 'react';
import { AppShell, Burger, Group, Text, NavLink, Box, Stack } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { LayoutDashboard, ReceiptText, Target, Settings, Flame } from 'lucide-react';
import { useHouseholdStore } from '../store/useHouseholdStore';

interface LayoutProps {
    children: React.ReactNode;
    activeTab: string;
    onTabChange: (tab: string) => void;
}

export default function Layout({ children, activeTab, onTabChange }: LayoutProps) {
    const [opened, { toggle }] = useDisclosure();
    const streak = useHouseholdStore((state) => state.streak);

    return (
        <AppShell
            header={{ height: 60 }}
            navbar={{
                width: 300,
                breakpoint: 'sm',
                collapsed: { mobile: !opened },
            }}
            padding="md"
            styles={{
                main: {
                    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                    minHeight: '100vh',
                },
                navbar: {
                    backgroundColor: 'rgba(15, 23, 42, 0.8)',
                    backdropFilter: 'blur(10px)',
                    borderRight: '1px solid rgba(255, 255, 255, 0.1)',
                },
                header: {
                    backgroundColor: 'rgba(15, 23, 42, 0.8)',
                    backdropFilter: 'blur(10px)',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                }
            }}
        >
            <AppShell.Header>
                <Group h="100%" px="md" justify="space-between">
                    <Group>
                        <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" color="white" />
                        <Text size="xl" fw={900} variant="gradient" gradient={{ from: 'emerald', to: 'cyan' }}>
                            항해지계
                        </Text>
                    </Group>
                    <Group gap="xs">
                        <Flame size={20} color="#ff4500" fill="#ff4500" />
                        <Text fw={700} c="orange">Streak: {streak}일</Text>
                    </Group>
                </Group>
            </AppShell.Header>

            <AppShell.Navbar p="md">
                <Stack gap="sm">
                    <NavLink
                        label="대시보드"
                        leftSection={<LayoutDashboard size={20} />}
                        active={activeTab === 'dashboard'}
                        onClick={() => { onTabChange('dashboard'); toggle(); }}
                        variant="light"
                        color="emerald"
                    />
                    <NavLink
                        label="기록하기"
                        leftSection={<ReceiptText size={20} />}
                        active={activeTab === 'entry'}
                        onClick={() => { onTabChange('entry'); toggle(); }}
                    />
                    <NavLink
                        label="내역 관리"
                        leftSection={<Target size={20} />}
                        active={activeTab === 'goals'}
                        onClick={() => { onTabChange('goals'); toggle(); }}
                    />
                    <NavLink
                        label="설정"
                        leftSection={<Settings size={20} />}
                        active={activeTab === 'settings'}
                        onClick={() => { onTabChange('settings'); toggle(); }}
                    />
                </Stack>
            </AppShell.Navbar>

            <AppShell.Main>
                <Box maw={1200} mx="auto">
                    {children}
                </Box>
            </AppShell.Main>
        </AppShell>
    );
}
