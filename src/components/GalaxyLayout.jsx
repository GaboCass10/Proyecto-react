import { Box, Flex } from "@chakra-ui/react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export const GalaxyLayout = ({ children }) => (
  <Flex direction="column" minH="100vh" bg="gray.950">
    <Navbar />
    <Box as="main" flex={1}>
      {children}
    </Box>
    <Footer />
  </Flex>
);