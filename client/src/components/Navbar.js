import {
    Box,
    Flex,
    HStack,
    Button,
    Heading,
    IconButton,
    useDisclosure,
    VStack,
    CloseButton,
} from "@chakra-ui/react";
import { Link, useLocation } from "react-router-dom";
import { HamburgerIcon } from "@chakra-ui/icons";

const NAV_ITEMS = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Team", path: "/team" },
    { label: "Methodology", path: "/methodology" },
    { label: "Explorer", path: "/explorer" },
];

export default function Navbar() {
    const location = useLocation();
    const { isOpen, onToggle, onClose } = useDisclosure();

    const isActive = (path) => location.pathname === path;

    return (
        <Box
            as="nav"
            position="sticky"
            top={0}
            zIndex={1000}
            bg="rgba(247, 236, 231, 0.92)"
            backdropFilter="blur(16px)"
            borderBottom="2px solid #000C5C"
            boxShadow="0 2px 16px rgba(0, 12, 92, 0.08)"
        >
            <Flex
                maxW="1400px"
                mx="auto"
                px={{ base: 4, md: 8 }}
                py={3}
                align="center"
                justify="space-between"
            >
                {/* Logo */}
                <Heading
                    as={Link}
                    to="/"
                    size="md"
                    color="#000C5C"
                    fontFamily="'Playfair Display', serif"
                    fontWeight="800"
                    letterSpacing="-0.5px"
                    _hover={{ textDecoration: "none", opacity: 0.85 }}
                    transition="opacity 0.2s"
                >
                    Font Census
                </Heading>

                {/* Desktop Nav */}
                <HStack spacing={1} display={{ base: "none", md: "flex" }}>
                    {NAV_ITEMS.map((item) => (
                        <Button
                            key={item.path}
                            as={Link}
                            to={item.path}
                            variant="ghost"
                            size="sm"
                            fontWeight={isActive(item.path) ? "700" : "500"}
                            color="#000C5C"
                            bg={
                                isActive(item.path)
                                    ? "rgba(0, 12, 92, 0.1)"
                                    : "transparent"
                            }
                            borderRadius="full"
                            px={4}
                            _hover={{
                                bg: "rgba(0, 12, 92, 0.08)",
                                transform: "translateY(-1px)",
                            }}
                            transition="all 0.2s"
                        >
                            {item.label}
                        </Button>
                    ))}
                </HStack>

                {/* Mobile Hamburger */}
                <IconButton
                    icon={<HamburgerIcon />}
                    variant="ghost"
                    color="#000C5C"
                    display={{ base: "flex", md: "none" }}
                    onClick={onToggle}
                    aria-label="Toggle navigation"
                />
            </Flex>

            {/* Mobile Menu */}
            {isOpen && (
                <Box
                    display={{ base: "block", md: "none" }}
                    bg="#F7ECE7"
                    borderTop="1px solid rgba(0, 12, 92, 0.1)"
                    pb={4}
                >
                    <Flex justify="flex-end" px={4} pt={2}>
                        <CloseButton color="#000C5C" onClick={onClose} />
                    </Flex>
                    <VStack spacing={1} px={4}>
                        {NAV_ITEMS.map((item) => (
                            <Button
                                key={item.path}
                                as={Link}
                                to={item.path}
                                variant="ghost"
                                size="sm"
                                w="full"
                                justifyContent="flex-start"
                                fontWeight={
                                    isActive(item.path) ? "700" : "500"
                                }
                                color="#000C5C"
                                bg={
                                    isActive(item.path)
                                        ? "rgba(0, 12, 92, 0.1)"
                                        : "transparent"
                                }
                                borderRadius="lg"
                                onClick={onClose}
                                _hover={{ bg: "rgba(0, 12, 92, 0.06)" }}
                            >
                                {item.label}
                            </Button>
                        ))}
                    </VStack>
                </Box>
            )}
        </Box>
    );
}
