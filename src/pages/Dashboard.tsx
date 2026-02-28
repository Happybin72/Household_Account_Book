import {
    SimpleGrid,
    Paper,
    Text,
    Group,
    Stack,
    Title,
    Badge,
    Alert,
    Progress
} from '@mantine/core';
import {
    TrendingUp,
    TrendingDown,
    GraduationCap,
    AlertTriangle,
    CheckCircle,
    Calendar
} from 'lucide-react';
import { useHouseholdStore } from '../store/useHouseholdStore';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import TransactionForm from '../components/TransactionForm';

export default function Dashboard() {
    const {
        transactions,
        monthlyVariableBudget,
        tuitionGoal
    } = useHouseholdStore();

    const currentMonth = new Date().toISOString().slice(0, 7);
    const monthlyTransactions = transactions.filter(t => t.date.startsWith(currentMonth));

    const totalIncome = monthlyTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = monthlyTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    const fixedExpenses = monthlyTransactions
        .filter(t => t.type === 'expense' && t.largeCategoryId === 'fixed')
        .reduce((sum, t) => sum + t.amount, 0);

    const variableExpenses = monthlyTransactions
        .filter(t => t.type === 'expense' && t.largeCategoryId === 'variable')
        .reduce((sum, t) => sum + t.amount, 0);

    const savings = totalIncome - totalExpenses;
    const totalSavedSoFar = transactions
        .filter(t => t.largeCategoryId === 'savings' || (t.type === 'income' && t.smallCategoryId === 'goal-tuition'))
        .reduce((sum, t) => sum + t.amount, 0);

    const tuitionProgress = Math.min(Math.round((totalSavedSoFar / tuitionGoal) * 100), 100);

    // Spending Guide Logic
    const daysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
    const dayOfMonth = new Date().getDate();
    const remainingDays = daysInMonth - dayOfMonth + 1;
    const remainingVariableBudget = monthlyVariableBudget - variableExpenses;
    const dailyStandardLimit = Math.floor(monthlyVariableBudget / daysInMonth);
    const dailySafeLimit = Math.max(0, Math.floor(remainingVariableBudget / remainingDays));

    // Alert Status
    const variableUsagePercent = (variableExpenses / monthlyVariableBudget) * 100;
    let alertStatus: { color: string, label: string, icon: any } = { color: 'emerald', label: '안전', icon: CheckCircle };
    if (variableUsagePercent >= 90) {
        alertStatus = { color: 'red', label: '위험', icon: AlertTriangle };
    } else if (variableUsagePercent >= 70) {
        alertStatus = { color: 'orange', label: '주의', icon: AlertTriangle };
    }

    const chartData = [
        { name: '고정지출', value: fixedExpenses, color: '#4dabf7' },
        { name: '변동지출', value: variableExpenses, color: '#fab005' },
        { name: '저축/남은돈', value: Math.max(0, savings), color: '#40c057' },
    ];

    // Monthly Trend Data
    const trendData = (() => {
        const months = [];
        for (let i = 5; i >= 0; i--) {
            const d = new Date();
            d.setMonth(d.getMonth() - i);
            months.push(d.toISOString().slice(0, 7));
        }
        return months.map(month => {
            const monthTrans = transactions.filter(t => t.date.startsWith(month));
            return {
                name: `${parseInt(month.slice(5))}월`,
                수입: monthTrans.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
                지출: monthTrans.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0),
            };
        });
    })();

    // Top Merchant Analysis
    const merchantAnalysis = monthlyTransactions
        .filter(t => t.type === 'expense' && t.merchant)
        .reduce((acc, t) => {
            acc[t.merchant] = (acc[t.merchant] || 0) + t.amount;
            return acc;
        }, {} as Record<string, number>);

    const topMerchants = Object.entries(merchantAnalysis)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5);

    return (
        <Stack gap="xl" py="lg">
            <Group justify="space-between">
                <Title order={2} c="white">나의 자산 항해</Title>
                <Badge size="lg" color={alertStatus.color} variant="filled" leftSection={<alertStatus.icon size={14} />}>
                    소비 상태: {alertStatus.label}
                </Badge>
            </Group>

            <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg">
                <Paper className="glass-card" p="md">
                    <Group justify="space-between">
                        <div>
                            <Text size="xs" c="dimmed" tt="uppercase" fw={700}>이번 달 총 수입</Text>
                            <Text fw={700} size="xl">₩{totalIncome.toLocaleString()}</Text>
                        </div>
                        <TrendingUp color="#40c057" size={32} />
                    </Group>
                </Paper>

                <Paper className="glass-card" p="md">
                    <Group justify="space-between">
                        <div>
                            <Text size="xs" c="dimmed" tt="uppercase" fw={700}>이번 달 총 지출</Text>
                            <Text fw={700} size="xl">₩{totalExpenses.toLocaleString()}</Text>
                        </div>
                        <TrendingDown color="#fa5252" size={32} />
                    </Group>
                </Paper>

                <Paper className="glass-card" p="md">
                    <Group justify="space-between">
                        <div>
                            <Text size="xs" c="dimmed" tt="uppercase" fw={700}>남은 변동 예산</Text>
                            <Text fw={700} size="xl" c={remainingVariableBudget < 0 ? 'red' : 'inherit'}>
                                ₩{remainingVariableBudget.toLocaleString()}
                            </Text>
                        </div>
                        <Calendar color="#4dabf7" size={32} />
                    </Group>
                </Paper>
            </SimpleGrid>

            <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
                <Stack gap="lg">
                    <Paper className="glass-card" p="xl" radius="lg">
                        <Title order={4} mb="md">지출 요약</Title>
                        <div style={{ height: 250 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={chartData}
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                        label={({ name, percent }) => `${name} ${(percent ? percent * 100 : 0).toFixed(0)}%`}
                                    >
                                        {chartData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        formatter={(value: any) => `₩${Number(value).toLocaleString()}`}
                                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <Group justify="center" gap="xl">
                            {chartData.map((item) => (
                                <Group key={item.name} gap="xs">
                                    <div style={{ width: 12, height: 12, borderRadius: '2px', backgroundColor: item.color }} />
                                    <Text size="sm">{item.name}</Text>
                                </Group>
                            ))}
                        </Group>
                    </Paper>

                    <Paper className="glass-card" p="xl" radius="lg">
                        <Title order={4} mb="md">월별 수지 추이</Title>
                        <div style={{ height: 250 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={trendData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                    <XAxis dataKey="name" stroke="#94a3b8" />
                                    <YAxis stroke="#94a3b8" tickFormatter={(val) => `${val / 10000}만`} />
                                    <Tooltip
                                        formatter={(value: any) => `₩${Number(value).toLocaleString()}`}
                                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                                    />
                                    <Legend />
                                    <Bar dataKey="수입" fill="#40c057" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="지출" fill="#fa5252" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Paper>

                    <Paper className="glass-card" p="xl" radius="lg">
                        <Group justify="space-between" mb="xs">
                            <Group gap="xs">
                                <GraduationCap size={24} color="#63e6be" />
                                <Title order={4}>대학원 진학 목표</Title>
                            </Group>
                            <Text fw={700} c="emerald">{tuitionProgress}%</Text>
                        </Group>
                        <Progress color="emerald" size="xl" value={tuitionProgress} striped animated radius="xl" />
                        <Text size="sm" c="dimmed" mt="sm">
                            목표액: ₩{tuitionGoal.toLocaleString()} / 현재: ₩{totalSavedSoFar.toLocaleString()}
                        </Text>
                    </Paper>

                    <Alert
                        variant="light"
                        color={alertStatus.color}
                        title="오늘의 소비 가이드"
                        icon={<alertStatus.icon size={18} />}
                    >
                        변동지출 예산(80만원) 기준 권장 하루 지출은 <Text span fw={700} inherit>₩{dailyStandardLimit.toLocaleString()}</Text>입니다.
                        <br />
                        현재 남은 예산 기준, 오늘은 최대 <Text span fw={700} inherit color={dailySafeLimit > dailyStandardLimit * 1.5 ? 'orange' : 'inherit'}>₩{dailySafeLimit.toLocaleString()}</Text>까지 지출 가능합니다.
                    </Alert>

                    {topMerchants.length > 0 && (
                        <Paper className="glass-card" p="xl" radius="lg">
                            <Title order={4} mb="md">주요 지출처 (Top 5)</Title>
                            <Stack gap="sm">
                                {topMerchants.map(([name, value], index) => (
                                    <Group key={name} justify="space-between">
                                        <Group gap="xs">
                                            <Badge color="gray" variant="light">{index + 1}</Badge>
                                            <Text size="sm" fw={500}>{name}</Text>
                                        </Group>
                                        <Text size="sm" fw={700}>₩{value.toLocaleString()}</Text>
                                    </Group>
                                ))}
                            </Stack>
                        </Paper>
                    )}
                </Stack>

                <TransactionForm />
            </SimpleGrid>
        </Stack>
    );
}
