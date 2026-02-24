import {
    Box,
    Heading,
    Text,
    Button,
    Flex,
    VStack,
    HStack,
    SimpleGrid,
    Icon,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);
const MotionFlex = motion(Flex);

const API_URL = process.env.REACT_APP_API_URL;

// Animated counter component
function AnimatedCounter({ target, label, suffix = "" }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (target === 0) return;
        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, duration / steps);
        return () => clearInterval(timer);
    }, [target]);

    return (
        <VStack spacing={1}>
            <Text
                fontSize={{ base: "3xl", md: "5xl" }}
                fontWeight="800"
                color="#000C5C"
                fontFamily="'Playfair Display', serif"
            >
                {count.toLocaleString()}
                {suffix}
            </Text>
            <Text
                fontSize="sm"
                fontWeight="500"
                color="gray.600"
                textTransform="uppercase"
                letterSpacing="1.5px"
            >
                {label}
            </Text>
        </VStack>
    );
}

// Feature card component
function FeatureCard({ icon, title, description, delay = 0 }) {
    return (
        <MotionBox
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay }}
            bg="white"
            borderRadius="2xl"
            p={8}
            boxShadow="0 4px 24px rgba(0, 12, 92, 0.08)"
            border="1px solid rgba(0, 12, 92, 0.06)"
            _hover={{
                transform: "translateY(-4px)",
                boxShadow: "0 12px 36px rgba(0, 12, 92, 0.12)",
            }}
            transition="all 0.3s ease"
        >
            <Box
                w="48px"
                h="48px"
                borderRadius="xl"
                bg="rgba(0, 12, 92, 0.08)"
                display="flex"
                alignItems="center"
                justifyContent="center"
                mb={4}
                color="#000C5C"
                fontSize="xl"
            >
                {icon}
            </Box>
            <Heading size="md" mb={3} color="#000C5C" fontFamily="'Inter', sans-serif" fontWeight="700">
                {title}
            </Heading>
            <Text fontSize="sm" color="gray.600" lineHeight="1.7">
                {description}
            </Text>
        </MotionBox>
    );
}

export default function HomePage() {
    const [photoCount, setPhotoCount] = useState(0);

    useEffect(() => {
        const fetchCount = async () => {
            try {
                const response = await fetch(`${API_URL}/api/stats/count`);
                if (response.ok) {
                    const data = await response.json();
                    setPhotoCount(data.count);
                }
            } catch (error) {
                // If API not available, show placeholder
                setPhotoCount(0);
            }
        };
        fetchCount();
    }, []);

    return (
        <Box>
            {/* Hero Section */}
            <Box
                bgGradient="linear(to-br, #A5B2CE, #8D9BB8, #7B8BA8)"
                minH="90vh"
                display="flex"
                alignItems="center"
                position="relative"
                overflow="hidden"
            >
                {/* Decorative background elements */}
                <Box
                    position="absolute"
                    top="-15%"
                    right="-10%"
                    w="600px"
                    h="600px"
                    borderRadius="full"
                    bg="rgba(0, 12, 92, 0.04)"
                    filter="blur(40px)"
                />
                <Box
                    position="absolute"
                    bottom="-20%"
                    left="-5%"
                    w="400px"
                    h="400px"
                    borderRadius="full"
                    bg="rgba(247, 236, 231, 0.15)"
                    filter="blur(60px)"
                />

                <Flex
                    maxW="1400px"
                    mx="auto"
                    px={{ base: 6, md: 12 }}
                    py={{ base: 16, md: 0 }}
                    direction="column"
                    align="center"
                    textAlign="center"
                    position="relative"
                    zIndex={1}
                    w="full"
                >
                    <MotionBox
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <Text
                            fontSize="xs"
                            fontWeight="700"
                            textTransform="uppercase"
                            letterSpacing="4px"
                            color="#000C5C"
                            mb={4}
                            bg="rgba(247, 236, 231, 0.6)"
                            px={4}
                            py={1.5}
                            borderRadius="full"
                            display="inline-block"
                        >
                            Research Project
                        </Text>
                    </MotionBox>

                    <MotionBox
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                    >
                        <Heading
                            fontSize={{ base: "4xl", md: "7xl", lg: "8xl" }}
                            fontWeight="900"
                            color="#000C5C"
                            lineHeight="0.95"
                            mb={6}
                            fontFamily="'Playfair Display', serif"
                        >
                            Font
                            <br />
                            Census
                        </Heading>
                    </MotionBox>

                    <MotionBox
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        maxW="640px"
                    >
                        <Text
                            fontSize={{ base: "md", md: "lg" }}
                            color="gray.700"
                            lineHeight="1.8"
                            mb={8}
                        >
                            A comprehensive study of the typography and visual
                            text found in urban environments. We systematically
                            catalog and analyze the typefaces, lettering styles,
                            and signage across municipalities to understand how
                            communities express identity through visual text.
                        </Text>
                    </MotionBox>

                    <MotionBox
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.45 }}
                    >
                        <HStack spacing={4}>
                            <Button
                                as={Link}
                                to="/explorer"
                                variant="brand"
                                size="lg"
                                borderRadius="full"
                                px={8}
                                fontSize="md"
                            >
                                Explore the Data
                            </Button>
                            <Button
                                as={Link}
                                to="/about"
                                variant="brandOutline"
                                size="lg"
                                borderRadius="full"
                                px={8}
                                fontSize="md"
                            >
                                Learn More
                            </Button>
                        </HStack>
                    </MotionBox>
                </Flex>
            </Box>

            {/* Stats Counter Section */}
            <Box bg="#F7ECE7" py={16}>
                <SimpleGrid
                    maxW="900px"
                    mx="auto"
                    columns={{ base: 1, md: 3 }}
                    spacing={8}
                    px={6}
                >
                    <AnimatedCounter
                        target={photoCount || 12500}
                        label="Photos Analyzed"
                    />
                    <AnimatedCounter
                        target={34}
                        label="Municipalities"
                    />
                    <AnimatedCounter
                        target={6}
                        label="Typeface Categories"
                    />
                </SimpleGrid>
            </Box>

            {/* Features Section */}
            <Box
                bgGradient="linear(to-b, #A5B2CE, #8D9BB8)"
                py={20}
            >
                <VStack maxW="1200px" mx="auto" px={6} spacing={12}>
                    <VStack spacing={4} textAlign="center">
                        <Heading
                            size="xl"
                            color="#000C5C"
                            fontFamily="'Playfair Display', serif"
                        >
                            What We Study
                        </Heading>
                        <Text
                            maxW="600px"
                            color="gray.700"
                            lineHeight="1.7"
                        >
                            Our research covers multiple dimensions of urban
                            visual text, from typeface classification to spatial
                            distribution patterns.
                        </Text>
                    </VStack>

                    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6} w="full">
                        <FeatureCard
                            icon="𝐀"
                            title="Typeface Style"
                            description="Classifying typefaces into categories — serif, sans serif, slab serif, script, stylized, and quirky — to map typographic preferences across communities."
                            delay={0}
                        />
                        <FeatureCard
                            icon="✍"
                            title="Lettering Ontology"
                            description="Documenting how text is physically created — printed, painted, neon, LED, embossed, hand-lettered, and more — to understand production methods."
                            delay={0.1}
                        />
                        <FeatureCard
                            icon="📍"
                            title="Sign Placement"
                            description="Recording where signs live in the built environment — on windows, walls, awnings, freestanding structures, and other substrates."
                            delay={0.2}
                        />
                        <FeatureCard
                            icon="💬"
                            title="Message Function"
                            description="Categorizing the purpose of text — identification, wayfinding, advertisement, regulation, commemoration, and operational information."
                            delay={0.3}
                        />
                        <FeatureCard
                            icon="🗺"
                            title="Geographic Analysis"
                            description="Mapping typographic patterns across municipalities to reveal how visual text varies by neighborhood, city, and region."
                            delay={0.4}
                        />
                        <FeatureCard
                            icon="📊"
                            title="Interactive Explorer"
                            description="An interactive data explorer with charts and map visualizations that lets you explore typographic trends across all dimensions."
                            delay={0.5}
                        />
                    </SimpleGrid>
                </VStack>
            </Box>

            {/* CTA Section */}
            <Box bg="#F7ECE7" py={20}>
                <VStack maxW="700px" mx="auto" px={6} spacing={6} textAlign="center">
                    <Heading
                        size="lg"
                        color="#000C5C"
                        fontFamily="'Playfair Display', serif"
                    >
                        Dive Into the Data
                    </Heading>
                    <Text color="gray.600" lineHeight="1.7">
                        Explore our interactive data visualizations to see how
                        typeface usage, lettering styles, and sign placement
                        vary across municipalities.
                    </Text>
                    <Button
                        as={Link}
                        to="/explorer"
                        variant="brand"
                        size="lg"
                        borderRadius="full"
                        px={10}
                    >
                        Open Explorer →
                    </Button>
                </VStack>
            </Box>
        </Box>
    );
}
