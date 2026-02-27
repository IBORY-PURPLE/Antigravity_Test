'use client';

import { Container, Title, Text, Paper, Badge, Group } from '@mantine/core';
import { motion } from 'framer-motion';

const projects = [
    {
        title: 'Lumina',
        description: 'A revolutionary smart-home dashboard interface focusing on typography and real-time state synchronization.',
        image: '/images/lumina.png',
        tags: ['React', 'Next.js', 'Framer Motion']
    },
    {
        title: 'Chronos',
        description: 'A time management application designed with the aesthetic of high-end mechanical watches in mind.',
        image: '/images/chronos.png',
        tags: ['TypeScript', 'Mantine', 'Zustand']
    }
];

export default function ProjectsSection() {
    return (
        <Container size="md" className="py-24">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
            >
                <Title order={2} className="text-4xl md:text-5xl font-bold mb-16">
                    Selected Works.
                </Title>
            </motion.div>

            <div className="space-y-16">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <Paper
                            radius="2xl"
                            className={`p-8 md:p-12 overflow-hidden relative group cursor-pointer border border-gray-200 dark:border-zinc-800`}
                            style={{
                                backgroundImage: `url(${project.image})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                            }}
                        >
                            <div className="absolute inset-0 bg-white/60 dark:bg-black/70 backdrop-blur-md z-0 transition-opacity duration-500 group-hover:opacity-40" />

                            <div className="relative z-10 flex flex-col h-full min-h-[300px] justify-end">
                                <Title order={3} className="text-3xl font-bold mb-4 tracking-tight drop-shadow-md text-gray-900 dark:text-white">
                                    {project.title}
                                </Title>
                                <Text size="lg" className="max-w-xl mb-8 leading-relaxed font-medium text-gray-800 dark:text-gray-200 drop-shadow-sm">
                                    {project.description}
                                </Text>
                                <Group gap="xs">
                                    {project.tags.map(tag => (
                                        <Badge
                                            key={tag}
                                            variant="filled"
                                            color="dark"
                                            radius="sm"
                                            className="bg-black/80 text-white dark:bg-white/90 dark:text-black shadow-sm font-semibold"
                                        >
                                            {tag}
                                        </Badge>
                                    ))}
                                </Group>
                            </div>
                        </Paper>
                    </motion.div>
                ))}
            </div>
        </Container>
    );
}
