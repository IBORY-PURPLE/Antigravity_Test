'use client';

import { Container, Title, Text, SimpleGrid, Paper, ThemeIcon, rem } from '@mantine/core';
import { motion } from 'framer-motion';
import { IconCode, IconDeviceDesktopAnalytics, IconPalette } from '@tabler/icons-react';
import Image from 'next/image';

const stats = [
    {
        icon: <IconPalette size={rem(28)} stroke={1.5} />,
        title: 'Intuitive Design',
        description: 'Clean, minimalist, and user-centric interfaces drawing inspiration from Cupertino standards.',
    },
    {
        icon: <IconCode size={rem(28)} stroke={1.5} />,
        title: 'Modern Stack',
        description: 'Built with React, Next.js, and bleeding-edge tools to ensure speed, SEO, and maintainability.',
    },
    {
        icon: <IconDeviceDesktopAnalytics size={rem(28)} stroke={1.5} />,
        title: 'Flawless Execution',
        description: 'Every pixel is aligned, every animation smooth, ensuring a premium feel across all devices.',
    },
];

export default function AboutSection() {
    return (
        <Container size="md" className="py-24 relative">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                }}
            >
                <Title order={2} className="text-4xl md:text-5xl font-bold mb-6 text-center">
                    Crafting digital experiences.
                </Title>
                <Text c="dimmed" className="text-center max-w-2xl mx-auto mb-16 text-lg">
                    My philosophy revolves around simplicity and elegance.
                    By combining deep technical knowledge with an eye for design,
                    I build products that people love to use.
                </Text>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="w-full relative h-[400px] md:h-[500px] mb-20 rounded-3xl overflow-hidden shadow-2xl"
            >
                <Image
                    src="/images/workspace.png"
                    alt="Designer Workspace"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>

            <SimpleGrid cols={{ base: 1, md: 3 }} spacing="xl">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <Paper
                            p="xl"
                            radius="xl"
                            className="h-full border border-gray-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md transition-shadow hover:shadow-xl dark:shadow-none"
                        >
                            <ThemeIcon
                                size={56}
                                radius="xl"
                                variant="light"
                                color="dark"
                                className="mb-6 bg-gray-100 dark:bg-zinc-800 text-gray-900 dark:text-gray-100"
                            >
                                {stat.icon}
                            </ThemeIcon>
                            <Text size="xl" fw={600} className="font-semibold mb-3">
                                {stat.title}
                            </Text>
                            <Text c="dimmed" size="md" className="leading-relaxed">
                                {stat.description}
                            </Text>
                        </Paper>
                    </motion.div>
                ))}
            </SimpleGrid>

            {/* Decorative gradient blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
        </Container>
    );
}
