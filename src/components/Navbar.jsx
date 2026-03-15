import { Box, Flex, Text, HStack } from "@chakra-ui/react";
import { Link } from "react-router-dom";

export const Navbar = () => (
  <Box bg="rgba(10, 10, 15, 0.9)" px={8} py={4} position="sticky" top={0} zIndex={100} backdropFilter="blur(10px)" borderBottom="1px solid" borderColor="gray.800">
    <Flex h={16} alignItems="center" justifyContent="space-between" maxW="1200px" mx="auto">
      <Text fontWeight="bold" fontSize="xl" color="teal.300" letterSpacing="wider">NASA EXPLORER</Text>
      <HStack gap={8}>
        <Text as={Link} to="/" color="white" _hover={{ color: "teal.300" }} transition="0.3s">Inicio</Text>
        <Text as={Link} to="/gallery" color="white" _hover={{ color: "teal.300" }} transition="0.3s">Galería</Text>
        <Text as={Link} to="/contact" color="white" _hover={{ color: "teal.300" }} transition="0.3s">Contacto</Text>
      </HStack>
    </Flex>
  </Box>
);