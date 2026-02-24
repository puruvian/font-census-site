import { Box, Flex, Text, HStack, Link as ChakraLink } from "@chakra-ui/react";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <Box
            bg="#000C5C"
            color="whiteAlpha.800"
            py={8}
            mt="auto"
        >
            <Flex
                maxW="1400px"
                mx="auto"
                px={{ base: 4, md: 8 }}
                direction={{ base: "column", md: "row" }}
                justify="space-between"
                align={{ base: "center", md: "flex-start" }}
                gap={6}
            >
                <Box textAlign={{ base: "center", md: "left" }}>
                    <Text
                        fontFamily="'Playfair Display', serif"
                        fontSize="lg"
                        fontWeight="700"
                        color="white"
                        mb={2}
                    >
                        Font Census
                    </Text>
                    <Text fontSize="sm" maxW="320px" opacity={0.7}>
                        Studying the typography and visual text of urban
                        environments through systematic data collection and
                        analysis.
                    </Text>
                </Box>

                <HStack spacing={6}>
                    <ChakraLink
                        as={Link}
                        to="/about"
                        fontSize="sm"
                        _hover={{ color: "white", textDecoration: "underline" }}
                    >
                        About
                    </ChakraLink>
                    <ChakraLink
                        as={Link}
                        to="/team"
                        fontSize="sm"
                        _hover={{ color: "white", textDecoration: "underline" }}
                    >
                        Team
                    </ChakraLink>
                    <ChakraLink
                        as={Link}
                        to="/methodology"
                        fontSize="sm"
                        _hover={{ color: "white", textDecoration: "underline" }}
                    >
                        Methodology
                    </ChakraLink>
                    <ChakraLink
                        as={Link}
                        to="/explorer"
                        fontSize="sm"
                        _hover={{ color: "white", textDecoration: "underline" }}
                    >
                        Explorer
                    </ChakraLink>
                </HStack>

                <Text fontSize="xs" opacity={0.5} textAlign={{ base: "center", md: "right" }}>
                    © {new Date().getFullYear()} Font Census Research Project.
                    <br />
                    All rights reserved.
                </Text>
            </Flex>
        </Box>
    );
}
