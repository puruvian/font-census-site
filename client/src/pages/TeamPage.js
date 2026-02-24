import {
    Box,
    Heading,
    Text,
    VStack,
    SimpleGrid,
    Avatar,
    Flex,
} from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const TEAM_MEMBERS = [
    {
        name: "Team Member 1",
        role: "Principal Investigator",
        bio: "Research lead with expertise in urban studies and design.",
    },
    {
        name: "Team Member 2",
        role: "Co-Investigator",
        bio: "Specializes in typography, visual communication, and signage analysis.",
    },
    {
        name: "Team Member 3",
        role: "Research Assistant",
        bio: "Responsible for data collection, labeling, and analysis tools.",
    },
    {
        name: "Team Member 4",
        role: "Research Assistant",
        bio: "Focuses on geographic information systems and spatial analysis.",
    },
    {
        name: "Team Member 5",
        role: "Developer",
        bio: "Builds the data infrastructure and interactive visualization tools.",
    },
    {
        name: "Team Member 6",
        role: "Developer",
        bio: "Works on AI-assisted labeling and data pipeline automation.",
    },
];

function TeamCard({ member, index }) {
    return (
        <MotionBox
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <Box
                bg="white"
                borderRadius="2xl"
                p={8}
                boxShadow="0 4px 24px rgba(0, 12, 92, 0.06)"
                border="1px solid rgba(0, 12, 92, 0.04)"
                textAlign="center"
                _hover={{
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 36px rgba(0, 12, 92, 0.1)",
                }}
                transition="all 0.3s ease"
            >
                <Avatar
                    size="xl"
                    name={member.name}
                    bg="rgba(0, 12, 92, 0.1)"
                    color="#000C5C"
                    mb={4}
                />
                <Heading
                    size="md"
                    color="#000C5C"
                    fontFamily="'Inter', sans-serif"
                    fontWeight="700"
                    mb={1}
                >
                    {member.name}
                </Heading>
                <Text
                    fontSize="sm"
                    fontWeight="600"
                    color="brand.400"
                    mb={3}
                    textTransform="uppercase"
                    letterSpacing="1px"
                >
                    {member.role}
                </Text>
                <Text fontSize="sm" color="gray.500" lineHeight="1.6">
                    {member.bio}
                </Text>
            </Box>
        </MotionBox>
    );
}

export default function TeamPage() {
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
                            Our Team
                        </Text>
                        <Heading
                            size="2xl"
                            color="#000C5C"
                            fontFamily="'Playfair Display', serif"
                            fontWeight="800"
                        >
                            The People Behind Font Census
                        </Heading>
                    </MotionBox>
                    <MotionBox
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                    >
                        <Text fontSize="lg" color="gray.700" lineHeight="1.8">
                            Our interdisciplinary team brings together expertise
                            in urban studies, design, computer science, and data
                            analysis.
                        </Text>
                    </MotionBox>
                </VStack>
            </Box>

            {/* Team Grid */}
            <Box bg="#F7ECE7" py={20}>
                <SimpleGrid
                    maxW="1100px"
                    mx="auto"
                    px={6}
                    columns={{ base: 1, md: 2, lg: 3 }}
                    spacing={6}
                >
                    {TEAM_MEMBERS.map((member, index) => (
                        <TeamCard
                            key={index}
                            member={member}
                            index={index}
                        />
                    ))}
                </SimpleGrid>
            </Box>
        </Box>
    );
}
