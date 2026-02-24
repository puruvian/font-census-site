import {
    Box,
    Heading,
    Text,
    VStack,
    Flex,
    SimpleGrid,
    OrderedList,
    ListItem,
} from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

function StepCard({ number, title, description }) {
    return (
        <Flex gap={5} align="flex-start">
            <Box
                w="44px"
                h="44px"
                flexShrink={0}
                borderRadius="xl"
                bg="#000C5C"
                display="flex"
                alignItems="center"
                justifyContent="center"
            >
                <Text fontSize="lg" fontWeight="800" color="white">
                    {number}
                </Text>
            </Box>
            <Box flex={1}>
                <Text fontWeight="700" color="#000C5C" mb={1} fontSize="lg">
                    {title}
                </Text>
                <Text fontSize="sm" color="gray.500" lineHeight="1.7">
                    {description}
                </Text>
            </Box>
        </Flex>
    );
}

export default function MethodologyPage() {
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
                            Our Approach
                        </Text>
                        <Heading
                            size="2xl"
                            color="#000C5C"
                            fontFamily="'Playfair Display', serif"
                            fontWeight="800"
                        >
                            Methodology
                        </Heading>
                    </MotionBox>
                    <MotionBox
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                    >
                        <Text fontSize="lg" color="gray.700" lineHeight="1.8">
                            Our research combines systematic fieldwork,
                            AI-assisted analysis, and human verification to
                            build a rigorous dataset of urban typography.
                        </Text>
                    </MotionBox>
                </VStack>
            </Box>

            {/* Process Steps */}
            <Box bg="#F7ECE7" py={20}>
                <VStack maxW="900px" mx="auto" px={6} spacing={16}>
                    {/* Data Collection */}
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
                                Data Collection Pipeline
                            </Heading>
                            <VStack align="stretch" spacing={6}>
                                <StepCard
                                    number="1"
                                    title="Field Photography"
                                    description="Researchers photograph signs and visual text across municipalities using standardized protocols. Each photo captures a single sign or group of signs in their environmental context."
                                />
                                <StepCard
                                    number="2"
                                    title="AI-Assisted Labeling"
                                    description="Photographs are processed through AI models that provide initial annotations for typeface style, lettering method, placement, message function, and other attributes."
                                />
                                <StepCard
                                    number="3"
                                    title="Human Verification"
                                    description="Trained annotators review and correct the AI-generated labels using our custom labeling tool, ensuring high data quality and consistency."
                                />
                                <StepCard
                                    number="4"
                                    title="Data Aggregation"
                                    description="Verified annotations are stored in a structured database and aggregated at the municipality level for geographic analysis and visualization."
                                />
                            </VStack>
                        </Box>
                    </MotionBox>

                    {/* Classification Framework */}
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
                                Classification Framework
                            </Heading>
                            <Text
                                color="gray.600"
                                lineHeight="1.8"
                                mb={6}
                            >
                                Each photograph is analyzed along multiple
                                dimensions using a standardized taxonomy:
                            </Text>
                            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
                                {[
                                    {
                                        title: "Typeface Style",
                                        items: [
                                            "Serif, Sans Serif, Slab Serif",
                                            "Script, Stylized, Quirky",
                                        ],
                                    },
                                    {
                                        title: "Lettering Ontology",
                                        items: [
                                            "Printed, Painted, Neon, LED",
                                            "Decal, Embossed, Handmade, etc.",
                                        ],
                                    },
                                    {
                                        title: "Sign Placement",
                                        items: [
                                            "Window, Wall, Awning, Fascia",
                                            "Freestanding, Pylon, Banner, etc.",
                                        ],
                                    },
                                    {
                                        title: "Message Function",
                                        items: [
                                            "Identification, Wayfinding",
                                            "Advertisement, Regulation, etc.",
                                        ],
                                    },
                                ].map((cat, i) => (
                                    <Box
                                        key={i}
                                        p={5}
                                        bg="rgba(0, 12, 92, 0.03)"
                                        borderRadius="xl"
                                    >
                                        <Text
                                            fontWeight="700"
                                            color="#000C5C"
                                            mb={2}
                                        >
                                            {cat.title}
                                        </Text>
                                        {cat.items.map((item, j) => (
                                            <Text
                                                key={j}
                                                fontSize="sm"
                                                color="gray.500"
                                            >
                                                {item}
                                            </Text>
                                        ))}
                                    </Box>
                                ))}
                            </SimpleGrid>
                        </Box>
                    </MotionBox>

                    {/* Quality Assurance */}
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
                                Quality Assurance
                            </Heading>
                            <Text color="gray.600" lineHeight="1.8" mb={4}>
                                We ensure data quality through a multi-step
                                verification process:
                            </Text>
                            <OrderedList spacing={3} pl={4}>
                                <ListItem color="gray.600" lineHeight="1.7">
                                    <Text as="span" fontWeight="600" color="gray.700">
                                        AI pre-screening
                                    </Text>{" "}
                                    — Initial labels are generated using trained
                                    vision-language models with confidence scores.
                                </ListItem>
                                <ListItem color="gray.600" lineHeight="1.7">
                                    <Text as="span" fontWeight="600" color="gray.700">
                                        Expert review
                                    </Text>{" "}
                                    — Each annotation is reviewed by a human
                                    annotator who can accept, modify, or reject
                                    the AI labels.
                                </ListItem>
                                <ListItem color="gray.600" lineHeight="1.7">
                                    <Text as="span" fontWeight="600" color="gray.700">
                                        Consistency checks
                                    </Text>{" "}
                                    — Automated scripts flag potential
                                    inconsistencies across the dataset for
                                    further review.
                                </ListItem>
                            </OrderedList>
                        </Box>
                    </MotionBox>
                </VStack>
            </Box>
        </Box>
    );
}
