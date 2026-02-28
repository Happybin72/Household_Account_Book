import { useState } from 'react';
import {
    Table,
    ActionIcon,
    Group,
    Text,
    TextInput,
    NumberInput,
    Button,
    Modal,
    Stack,
    Paper
} from '@mantine/core';
import { Pencil, Trash2 } from 'lucide-react';
import { useHouseholdStore, type Transaction } from '../store/useHouseholdStore';
import { CATEGORIES } from '../constants/categories';

export default function TransactionList() {
    const { transactions, deleteTransaction, updateTransaction } = useHouseholdStore();
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editValues, setEditValues] = useState<Partial<Transaction>>({});

    const getCategoryName = (id: string) => {
        // Simple lookup helper
        for (const large of CATEGORIES) {
            if (large.id === id) return large.name;
            for (const medium of large.children || []) {
                if (medium.id === id) return medium.name;
                for (const small of medium.children || []) {
                    if (small.id === id) return small.name;
                }
            }
        }
        return id;
    };

    const handleEdit = (t: Transaction) => {
        setEditingId(t.id);
        setEditValues(t);
    };

    const handleSave = () => {
        if (editingId) {
            updateTransaction(editingId, editValues);
            setEditingId(null);
        }
    };

    const rows = transactions.map((t) => (
        <Table.Tr key={t.id}>
            <Table.Td>{t.date}</Table.Td>
            <Table.Td>
                <Stack gap={0}>
                    <Text size="sm" fw={500}>{getCategoryName(t.largeCategoryId)}</Text>
                    <Text size="xs" c="dimmed">{getCategoryName(t.mediumCategoryId)} {' > '} {getCategoryName(t.smallCategoryId)}</Text>
                </Stack>
            </Table.Td>
            <Table.Td>
                <Stack gap={0}>
                    <Text size="sm" fw={500}>{t.merchant || '-'}</Text>
                    {t.note && <Text size="xs" c="dimmed">{t.note}</Text>}
                </Stack>
            </Table.Td>
            <Table.Td align="right">
                <Text fw={700} c={t.type === 'income' ? 'emerald' : 'red'}>
                    {t.type === 'income' ? '+' : '-'}{t.amount.toLocaleString()}원
                </Text>
            </Table.Td>
            <Table.Td>
                <Group gap="xs" justify="flex-end">
                    <ActionIcon variant="subtle" color="blue" onClick={() => handleEdit(t)}>
                        <Pencil size={16} />
                    </ActionIcon>
                    <ActionIcon variant="subtle" color="red" onClick={() => deleteTransaction(t.id)}>
                        <Trash2 size={16} />
                    </ActionIcon>
                </Group>
            </Table.Td>
        </Table.Tr>
    ));

    return (
        <Paper className="glass-card" p="xl" radius="lg">
            <Table verticalSpacing="sm">
                <Table.Thead>
                    <Table.Tr>
                        <Table.Th>날짜</Table.Th>
                        <Table.Th>카테고리</Table.Th>
                        <Table.Th>내용</Table.Th>
                        <Table.Th align="right">금액</Table.Th>
                        <Table.Th align="right">관리</Table.Th>
                    </Table.Tr>
                </Table.Thead>
                <Table.Tbody>{rows}</Table.Tbody>
            </Table>

            <Modal
                opened={!!editingId}
                onClose={() => setEditingId(null)}
                title="기록 수정"
                centered
                styles={{ content: { backgroundColor: '#1e293b', color: 'white' } }}
            >
                <Stack gap="md">
                    <TextInput
                        label="사용처"
                        value={editValues.merchant || ''}
                        onChange={(e) => setEditValues({ ...editValues, merchant: e.target.value })}
                    />
                    <TextInput
                        label="세부 메모"
                        value={editValues.note || ''}
                        onChange={(e) => setEditValues({ ...editValues, note: e.target.value })}
                    />
                    <NumberInput
                        label="금액"
                        value={editValues.amount || 0}
                        onChange={(val) => setEditValues({ ...editValues, amount: Number(val) })}
                        thousandSeparator=","
                    />
                    <Group justify="flex-end" mt="md">
                        <Button variant="subtle" color="gray" onClick={() => setEditingId(null)}>취소</Button>
                        <Button color="emerald" onClick={handleSave}>저장하기</Button>
                    </Group>
                </Stack>
            </Modal>
        </Paper>
    );
}
