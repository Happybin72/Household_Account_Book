export interface Category {
    id: string;
    name: string;
    children?: Category[];
}

export const CATEGORIES: Category[] = [
    {
        id: 'income',
        name: '수입',
        children: [
            {
                id: 'income-salary',
                name: '근로소득',
                children: [
                    { id: 'salary-main', name: '월급' },
                    { id: 'salary-bonus', name: '보너스/성과급' },
                ],
            },
            {
                id: 'income-sub',
                name: '부수입',
                children: [
                    { id: 'sub-carrot', name: '당근마켓' },
                    { id: 'sub-interest', name: '이자/배당' },
                    { id: 'sub-app', name: '앱테크' },
                ],
            },
            {
                id: 'income-etc',
                name: '기타수입',
                children: [
                    { id: 'etc-pocket', name: '용돈' },
                    { id: 'etc-refund', name: '환급금' },
                ],
            },
        ],
    },
    {
        id: 'fixed',
        name: '고정지출',
        children: [
            {
                id: 'fixed-housing',
                name: '주거',
                children: [
                    { id: 'housing-rent', name: '월세' },
                    { id: 'housing-utility', name: '공과금/관리비' },
                ],
            },
            {
                id: 'fixed-comm',
                name: '통신',
                children: [
                    { id: 'comm-phone', name: '휴대폰요금' },
                    { id: 'comm-internet', name: '인터넷/TV' },
                ],
            },
            {
                id: 'fixed-sub',
                name: '구독',
                children: [
                    { id: 'sub-ott', name: 'OTT(넷플릭스 등)' },
                    { id: 'sub-music', name: '음악스트리밍' },
                ],
            },
            {
                id: 'fixed-insurance',
                name: '보험/세금',
                children: [
                    { id: 'ins-health', name: '실손보험' },
                    { id: 'ins-life', name: '연금저축' },
                ],
            },
        ],
    },
    {
        id: 'variable',
        name: '변동지출',
        children: [
            {
                id: 'var-food',
                name: '식비',
                children: [
                    { id: 'food-main', name: '주식(마트/식재료)' },
                    { id: 'food-out', name: '외식/배달' },
                    { id: 'food-cafe', name: '카페/간식' },
                ],
            },
            {
                id: 'var-trans',
                name: '교통/차량',
                children: [
                    { id: 'trans-public', name: '대중교통' },
                    { id: 'trans-taxi', name: '택시' },
                ],
            },
            {
                id: 'var-life',
                name: '생활/피복',
                children: [
                    { id: 'life-goods', name: '생필품' },
                    { id: 'life-clothes', name: '의류/신발' },
                ],
            },
            {
                id: 'var-hobby',
                name: '문화/취미',
                children: [
                    { id: 'hobby-movie', name: '공연/영화' },
                    { id: 'hobby-exercise', name: '운동/헬스' },
                ],
            },
        ],
    },
    {
        id: 'savings',
        name: '저축/투자',
        children: [
            {
                id: 'save-goal',
                name: '목적자금',
                children: [
                    { id: 'goal-tuition', name: '대학원 등록금' },
                    { id: 'goal-emergency', name: '비상금' },
                ],
            },
            {
                id: 'save-invest',
                name: '자산운용',
                children: [
                    { id: 'inv-stock', name: '주식/코인' },
                    { id: 'inv-house', name: '주택청약' },
                ],
            },
        ],
    },
];
