import { useState } from 'react';
import {
    Paper,
    Select,
    NumberInput,
    TextInput,
    Button,
    Group,
    Stack,
    Title,
    SimpleGrid,
    Divider,
    ActionIcon,
    Tooltip
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { Coffee, Utensils, Bus, Zap, Home, Check } from 'lucide-react';
import { useHouseholdStore } from '../store/useHouseholdStore';
import { CATEGORIES } from '../constants/categories';

export default function TransactionForm() {
    const addTransaction = useHouseholdStore((state) => state.addTransaction);

    const [largeCat, setLargeCat] = useState<string | null>(null);
    const [mediumCat, setMediumCat] = useState<string | null>(null);
    const [smallCat, setSmallCat] = useState<string | null>(null);
    const [amount, setAmount] = useState<number | string>(0);
    const [merchant, setMerchant] = useState('');
    const [note, setNote] = useState('');

    const largeCategories = CATEGORIES.map(c => ({ value: c.id, label: c.name }));
    const currentLarge = CATEGORIES.find(c => c.id === largeCat);
    const mediumCategories = currentLarge?.children?.map(c => ({ value: c.id, label: c.name })) || [];
    const currentMedium = currentLarge?.children?.find(c => c.id === mediumCat);
    const smallCategories = currentMedium?.children?.map(c => ({ value: c.id, label: c.name })) || [];

    const handleSubmit = () => {
        if (!largeCat || !mediumCat || !smallCat || !amount) {
            notifications.show({
                title: '입력 오류',
                message: '모든 항목을 선택하고 금액을 입력해 주세요.',
                color: 'red',
            });
            return;
        }

        const today = new Date().toISOString().split('T')[0];
        addTransaction({
            date: today,
            amount: Number(amount),
            type: largeCat === 'income' ? 'income' : 'expense',
            largeCategoryId: largeCat,
            mediumCategoryId: mediumCat,
            smallCategoryId: smallCat,
            merchant,
            note,
        });

        notifications.show({
            title: '기록 완료',
            message: '성공적으로 저장되었습니다.',
            color: 'emerald',
            icon: <Check size={16} />,
        });

        // Reset some fields
        setAmount(0);
        setMerchant('');
        setNote('');
    };

    const quickEntry = (name: string, l: string, m: string, s: string, amt?: number) => {
        setLargeCat(l);
        setMediumCat(m);
        setSmallCat(s);
        if (amt) setAmount(amt);
        setMerchant(name);
        setNote('');
        notifications.show({
            title: '항목 채우기',
            message: '금액을 확인하고 [기록 완료]를 눌러주세요.',
            color: 'blue',
        });
    };

    const handleFixedAutoFill = (type: 'rent' | 'utility') => {
        if (type === 'rent') {
            quickEntry('월세', 'fixed', 'fixed-housing', 'housing-rent', 560000);
        } else {
            quickEntry('공과금/관리비', 'fixed', 'fixed-housing', 'housing-utility');
        }
    };

    return (
        <Paper className="glass-card" p="xl" radius="lg">
            <Stack gap="lg">
                <Group justify="space-between">
                    <Title order={3} c="white">오늘의 기록</Title>
                    <Group gap="xs">
                        <Button
                            variant="light"
                            color="blue"
                            size="xs"
                            leftSection={<Zap size={14} />}
                            onClick={() => handleFixedAutoFill('rent')}
                        >
                            월세 채우기
                        </Button>
                        <Button
                            variant="light"
                            color="cyan"
                            size="xs"
                            leftSection={<Zap size={14} />}
                            onClick={() => handleFixedAutoFill('utility')}
                        >
                            공과금 채우기
                        </Button>
                    </Group>
                </Group>

                <Divider label="자주 쓰는 항목 (Quick)" labelPosition="center" />
                <Group justify="center" gap="sm">
                    <Tooltip label="커피 (4,500원)">
                        <ActionIcon size="xl" radius="md" variant="light" color="orange" onClick={() => quickEntry('스타벅스', 'variable', 'var-food', 'food-cafe', 4500)}>
                            <Coffee size={24} />
                        </ActionIcon>
                    </Tooltip>
                    <Tooltip label="점심 (10,000원)">
                        <ActionIcon size="xl" radius="md" variant="light" color="yellow" onClick={() => quickEntry('점심식사', 'variable', 'var-food', 'food-main', 10000)}>
                            <Utensils size={24} />
                        </ActionIcon>
                    </Tooltip>
                    <Tooltip label="교통비 (1,500원)">
                        <ActionIcon size="xl" radius="md" variant="light" color="cyan" onClick={() => quickEntry('버스/지하철', 'variable', 'var-trans', 'trans-public', 1500)}>
                            <Bus size={24} />
                        </ActionIcon>
                    </Tooltip>
                    <Tooltip label="생필품 (마트)">
                        <ActionIcon size="xl" radius="md" variant="light" color="indigo" onClick={() => quickEntry('다이소/마트', 'variable', 'var-life', 'life-goods')}>
                            <Home size={24} />
                        </ActionIcon>
                    </Tooltip>
                </Group>

                <Divider label="상세 입력" labelPosition="center" />

                <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                    <Select
                        label="대항목"
                        placeholder="선택하세요"
                        data={largeCategories}
                        value={largeCat}
                        onChange={(val) => { setLargeCat(val); setMediumCat(null); setSmallCat(null); }}
                        styles={{ input: { backgroundColor: 'rgba(255,255,255,0.05)', color: 'white' } }}
                    />
                    <Select
                        label="중항목"
                        placeholder="대항목을 먼저 선택하세요"
                        data={mediumCategories}
                        value={mediumCat}
                        disabled={!largeCat}
                        onChange={(val) => { setMediumCat(val); setSmallCat(null); }}
                        styles={{ input: { backgroundColor: 'rgba(255,255,255,0.05)', color: 'white' } }}
                    />
                    <Select
                        label="소항목"
                        placeholder="중항목을 먼저 선택하세요"
                        data={smallCategories}
                        value={smallCat}
                        disabled={!mediumCat}
                        onChange={setSmallCat}
                        styles={{ input: { backgroundColor: 'rgba(255,255,255,0.05)', color: 'white' } }}
                    />
                    <NumberInput
                        label="금액 (₩)"
                        placeholder="금액을 입력하세요"
                        value={amount}
                        onChange={setAmount}
                        thousandSeparator=","
                        styles={{ input: { backgroundColor: 'rgba(255,255,255,0.05)', color: 'white' } }}
                    />
                    <TextInput
                        label="사용처 (가게명)"
                        placeholder="어디에서 쓰셨나요? (예: 스타벅스, 이마트)"
                        value={merchant}
                        onChange={(e) => setMerchant(e.currentTarget.value)}
                        styles={{ input: { backgroundColor: 'rgba(255,255,255,0.05)', color: 'white' } }}
                    />
                    <TextInput
                        label="세부 메모"
                        placeholder="간단한 내용을 적어주세요"
                        value={note}
                        onChange={(e) => setNote(e.currentTarget.value)}
                        styles={{ input: { backgroundColor: 'rgba(255,255,255,0.05)', color: 'white' } }}
                    />
                    <Button
                        mt="25px"
                        size="md"
                        variant="filled"
                        color="emerald"
                        onClick={handleSubmit}
                    >
                        기록 완료
                    </Button>
                </SimpleGrid>
            </Stack>
        </Paper>
    );
}
