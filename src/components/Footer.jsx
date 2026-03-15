import { Box, Text } from "@chakra-ui/react";

export const Footer = () => (
  <Box mt="auto" py={10} borderTop="1px solid" borderColor="gray.800" bg="gray.950">
    <Text fontSize="xs" color="gray.500" textAlign="center">
      Imágenes proporcionadas por la API de la NASA. Datos de dominio público.
    </Text>
    <Text fontSize="xs" color="gray.600" textAlign="center" mt={1}>
      © {new Date().getFullYear()} - Base Espacial de Control
    </Text>
  </Box>
);