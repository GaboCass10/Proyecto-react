import { Box, Heading, Text, VStack, Button, Container, Stack } from "@chakra-ui/react";
import { Link } from "react-router-dom";

const CometStyles = () => (
  <style>
    {`
      @keyframes cometPass {
        0% { transform: translateX(-100%) translateY(0vh) rotate(-45deg); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateX(200vw) translateY(100vh) rotate(-45deg); opacity: 0; }
      }
      .comet { position: absolute; background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,1), rgba(150,230,220,0.8)); height: 2px; border-radius: 2px; opacity: 0; animation: cometPass linear infinite; filter: drop-shadow(0 0 5px rgba(150,230,220,0.8)); }
      .c1 { width: 150px; top: 15vh; left: 10%; animation-duration: 6s; animation-delay: 1s; }
      .c2 { width: 250px; top: 40vh; left: -20%; animation-duration: 9s; animation-delay: 4s; }
      .c3 { width: 100px; top: 70vh; left: 50%; animation-duration: 5s; animation-delay: 7s; }
    `}
  </style>
);

export const Home = () => {
  return (
    <Box position="relative" minH="80vh" overflow="hidden">
      <CometStyles />
      <Box position="absolute" inset={0} zIndex={0} pointerEvents="none">
        <div className="comet c1"></div>
        <div className="comet c2"></div>
        <div className="comet c3"></div>
      </Box>

      <Container maxW="container.md" position="relative" zIndex={1} pt="15vh">
        <VStack gap={8} textAlign="center" p={10} bg="rgba(23, 25, 35, 0.8)" borderRadius="2xl" backdropFilter="blur(10px)" border="1px solid" borderColor="gray.700">
          <Heading size="3xl" color="white" fontWeight="extrabold">
            Explora el <Text as="span" color="teal.300">Espacio Profundo</Text>
          </Heading>
          <Text fontSize="xl" color="gray.300">
            Visualiza las últimas imágenes de Marte y las fotos astronómicas del día directamente desde las APIs de la NASA.
          </Text>
          <Stack direction={{ base: "column", md: "row" }} gap={4}>
            <Button as={Link} to="/gallery" colorPalette="teal" size="lg" px={10}>Ver Galería</Button>
            <Button as={Link} to="/contact" variant="outline" colorPalette="gray" size="lg">Contactar Base</Button>
          </Stack>
        </VStack>
      </Container>
    </Box>
  );
};