'use client';

import { Container, Group, Text, ActionIcon, useMantineColorScheme } from '@mantine/core';
import { IconSun, IconMoon } from '@tabler/icons-react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Navigation() {
    const { colorScheme, toggleColorScheme } = useMantineColorScheme();
    const { scrollY } = useScroll();
    const borderOpacity = useTransform(scrollY, [0, 50], [0, 1]);

    return (
        <motion.header
            className="fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl"
            style={{
                borderBottom: '1px solid',
                borderColor: useTransform(borderOpacity, opacity => `rgba(156, 163, 175, ${opacity * 0.2})`)
            }}
        >
            <Container size="md" className="h-16 flex items-center justify-between">
                <Text size="lg" className="font-semibold tracking-tighter cursor-pointer">
                    PORTFOLIO.
                </Text>

                <Group>
                    <Text size="sm" className="hidden md:block cursor-pointer hover:opacity-70 transition-opacity">Work</Text>
                    <Text size="sm" className="hidden md:block cursor-pointer hover:opacity-70 transition-opacity">About</Text>
                    <Text size="sm" className="hidden md:block cursor-pointer hover:opacity-70 transition-opacity">Contact</Text>

                    <ActionIcon
                        variant="subtle"
                        color="dark"
                        onClick={() => toggleColorScheme()}
                        className="ml-4"
                    >
                        {colorScheme === 'dark' ? <IconSun size={20} /> : <IconMoon size={20} />}
                    </ActionIcon>
                </Group>
            </Container>
        </motion.header>
    );
}
