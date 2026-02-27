'use client';

import { Container, Title, Text, Button, Group } from '@mantine/core';
import { motion } from 'framer-motion';
import { IconArrowRight } from '@tabler/icons-react';
import Image from 'next/image';

export default function HeroSection() {
    return (
        <Container size="md" className="min-h-screen flex flex-col justify-center relative">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <Title
                            order={1}
                            className="text-5xl md:text-7xl font-bold tracking-tight mb-4"
                            style={{ fontFamily: 'var(--font-geist-sans)' }}
                        >
                            Designer.
                            <br />
                            Developer.
                            <br />
                            <span className="text-gray-500">Creator.</span>
                        </Title>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <Text size="xl" c="dimmed" className="max-w-xl mb-8 leading-relaxed">
                            I craft digital experiences that blend aesthetic elegance with robust engineering.
                            Focusing on intuitive design and flawless execution.
                        </Text>

                        <Group>
                            <Button
                                size="lg"
                                radius="xl"
                                color="dark"
                                rightSection={<IconArrowRight size={18} />}
                                className="transition-transform hover:scale-105 active:scale-95 shadow-md flex items-center justify-center bg-black hover:bg-gray-800 text-white dark:bg-white dark:text-black dark:hover:bg-gray-200"
                            >
                                View Work
                            </Button>
                            <Button
                                size="lg"
                                radius="xl"
                                variant="default"
                                className="transition-transform hover:scale-105 active:scale-95"
                            >
                                Contact Me
                            </Button>
                        </Group>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="relative hidden md:block aspect-square w-full mix-blend-multiply dark:mix-blend-screen"
                >
                    <Image
                        src="/images/hero.png"
                        alt="Abstract 3D Shape"
                        fill
                        className="object-contain drop-shadow-2xl"
                        priority
                    />
                </motion.div>
            </div>

            {/* Decorative gradient blur (Apple-like subtle color pop) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
        </Container>
    );
}
