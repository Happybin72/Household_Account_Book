import { createTheme, type MantineColorsTuple } from '@mantine/core';

const myColor: MantineColorsTuple = [
    '#ebfef5',
    '#dcfbe9',
    '#b9f4d1',
    '#93edb8',
    '#74e8a3',
    '#61e596',
    '#56e38f',
    '#46c97d',
    '#3ab36e',
    '#279b5c'
];

export const theme = createTheme({
    primaryColor: 'emerald',
    colors: {
        emerald: myColor,
    },
    fontFamily: 'Inter, sans-serif',
    defaultRadius: 'md',
    components: {
        Card: {
            defaultProps: {
                shadow: 'sm',
                padding: 'xl',
                radius: 'lg',
            },
            styles: {
                root: {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                },
            },
        },
    },
});
