import {
    Box,
    Heading,
    Text,
    VStack,
    SimpleGrid,
    Flex,
} from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

export default function AboutPage() {
    return (
        <Box>
            {/* Header */}
            <Box
                bgGradient="linear(to-br, #A5B2CE, #8D9BB8)"
                py={{ base: 16, md: 24 }}
                textAlign="center"
            >
                <VStack maxW="800px" mx="auto" px={6} spacing={6}>
                    <MotionBox
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Text
                            fontSize="xs"
                            fontWeight="700"
                            textTransform="uppercase"
                            letterSpacing="4px"
                            color="#000C5C"
                            mb={2}
                        >
                            About the Project
                        </Text>
                        <Heading
                            size="2xl"
                            color="#000C5C"
                            fontFamily="'Playfair Display', serif"
                            fontWeight="800"
                        >
                            Understanding Urban Typography
                        </Heading>
                    </MotionBox>
                    <MotionBox
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                    >
                        <Text fontSize="lg" color="gray.700" lineHeight="1.8">
                            The Font Census project is a systematic study of
                            visual text in the built environment. We aim to
                            understand how communities express identity,
                            culture, and function through the typefaces and
                            signage that surround us.
                        </Text>
                    </MotionBox>
                </VStack>
            </Box>

            {/* Content Sections */}
            <Box bg="#F7ECE7" py={20}>
                <VStack maxW="1000px" mx="auto" px={6} spacing={16}>
                    {/* Research Goals */}
                    <MotionBox
                        w="full"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <Box
                            bg="white"
                            borderRadius="2xl"
                            p={{ base: 6, md: 10 }}
                            boxShadow="0 4px 24px rgba(0, 12, 92, 0.06)"
                        >
                            <Heading
                                size="lg"
                                color="#000C5C"
                                fontFamily="'Playfair Display', serif"
                                mb={4}
                            >
                                Research Goals
                            </Heading>
                            <Text
                                color="gray.600"
                                lineHeight="1.8"
                                mb={6}
                            >
                                Our project seeks to answer fundamental questions
                                about how visual text shapes and reflects the
                                character of urban spaces. By systematically
                                collecting and analyzing typography across
                                municipalities, we build a comprehensive picture
                                of the visual landscape.
                            </Text>
                            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
                                {[
                                    {
                                        title: "Catalog Urban Typography",
                                        text: "Create a comprehensive database of typeface usage, lettering methods, and sign placements across multiple municipalities.",
                                    },
                                    {
                                        title: "Identify Regional Patterns",
                                        text: "Discover how typographic trends vary by geography, uncovering the visual signatures of different communities.",
                                    },
                                    {
                                        title: "Document Temporal Changes",
                                        text: "Track how the visual textual environment evolves over time, from ghost signs to modern LED displays.",
                                    },
                                    {
                                        title: "Enable Public Exploration",
                                        text: "Make our data publicly accessible through interactive visualizations so anyone can explore urban typographic patterns.",
                                    },
                                ].map((item, i) => (
                                    <Box key={i}>
                                        <Text
                                            fontWeight="700"
                                            color="#000C5C"
                                            mb={1}
                                        >
                                            {item.title}
                                        </Text>
                                        <Text
                                            fontSize="sm"
                                            color="gray.500"
                                            lineHeight="1.7"
                                        >
                                            {item.text}
                                        </Text>
                                    </Box>
                                ))}
                            </SimpleGrid>
                        </Box>
                    </MotionBox>

                    {/* Background */}
                    <MotionBox
                        w="full"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <Box
                            bg="white"
                            borderRadius="2xl"
                            p={{ base: 6, md: 10 }}
                            boxShadow="0 4px 24px rgba(0, 12, 92, 0.06)"
                        >
                            <Heading
                                size="lg"
                                color="#000C5C"
                                fontFamily="'Playfair Display', serif"
                                mb={4}
                            >
                                Background
                            </Heading>
                            <VStack align="stretch" spacing={4}>
                                <Text color="gray.600" lineHeight="1.8">
                                    Every street has a story told through its
                                    signs... from hand-painted murals to
                                    mass-produced vinyl decals, from elegant
                                    serif storefronts to bold sans-serif
                                    wayfinding. The Font Census project treats
                                    this rich visual layer as data worth
                                    studying systematically.
                                </Text>
                                <Text color="gray.600" lineHeight="1.8">
                                    Our work builds on traditions in urban
                                    studies, design research, and digital
                                    humanities. By combining fieldwork
                                    photography with structured data analysis and
                                    AI-assisted labeling, we can process
                                    thousands of images to reveal patterns that
                                    would be invisible to the casual observer.
                                </Text>
                                <Text color="gray.600" lineHeight="1.8">
                                    The project currently focuses on Orange
                                    County, California, with plans to expand to
                                    additional regions. Our dataset includes
                                    photographs of signs and visual text from
                                    across the county's municipalities, each
                                    annotated with detailed typographic
                                    metadata.
                                </Text>
                            </VStack>
                        </Box>
                    </MotionBox>

                    {/* Key Questions */}
                    <MotionBox
                        w="full"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <Box
                            bg="white"
                            borderRadius="2xl"
                            p={{ base: 6, md: 10 }}
                            boxShadow="0 4px 24px rgba(0, 12, 92, 0.06)"
                        >
                            <Heading
                                size="lg"
                                color="#000C5C"
                                fontFamily="'Playfair Display', serif"
                                mb={6}
                            >
                                Key Research Questions
                            </Heading>
                            <VStack align="stretch" spacing={4}>
                                {[
                                    "How does typeface usage differ between municipalities? Do wealthier neighborhoods favor different styles?",
                                    "What is the relationship between lettering method (hand-painted vs. printed vs. neon) and neighborhood character?",
                                    "How has the prevalence of COVID-related signage changed the visual landscape?",
                                    "What patterns emerge between sign placement (windows, walls, freestanding) and message function?",
                                    "Can typographic analysis reveal economic, cultural, or historical characteristics of a community?",
                                ].map((q, i) => (
                                    <Flex key={i} align="flex-start" gap={3}>
                                        <Box
                                            w="28px"
                                            h="28px"
                                            flexShrink={0}
                                            borderRadius="full"
                                            bg="rgba(0, 12, 92, 0.08)"
                                            display="flex"
                                            alignItems="center"
                                            justifyContent="center"
                                            mt={0.5}
                                        >
                                            <Text
                                                fontSize="xs"
                                                fontWeight="700"
                                                color="#000C5C"
                                            >
                                                {i + 1}
                                            </Text>
                                        </Box>
                                        <Text
                                            color="gray.600"
                                            lineHeight="1.7"
                                            fontSize="sm"
                                        >
                                            {q}
                                        </Text>
                                    </Flex>
                                ))}
                            </VStack>
                        </Box>
                    </MotionBox>
                </VStack>
            </Box>
        </Box>
    );
}
