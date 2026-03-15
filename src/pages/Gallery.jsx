import { Box, SimpleGrid, Image, Text, Spinner, Center, Badge, VStack } from "@chakra-ui/react";
import { useFetch } from "../hooks/useFetch";

const API_KEY = import.meta.env.VITE_NASA_API_KEY;
const NASA_URL = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&count=50`;

const PhotoCard = ({ item }) => (
  <Box bg="gray.800" borderRadius="xl" overflow="hidden" shadow="xl" border="1px solid" borderColor="gray.700" transition="transform 0.3s" _hover={{ transform: "scale(1.03)" }}>
    <Image src={item.url} alt={item.title} h="250px" w="100%" objectFit="cover" />
    <VStack p={4} align="start" gap={2}>
      <Badge colorPalette="teal">{item.date}</Badge>
      <Text fontWeight="bold" color="white" noOfLines={1}>{item.title}</Text>
    </VStack>
  </Box>
);

export const Gallery = () => {
  const { data, loading, error } = useFetch(NASA_URL);

  if (loading) return (
    <Center h="60vh">
      <VStack gap={4}>
        <Spinner size="xl" color="teal.500" thickness="4px" />
        <Text color="teal.300" fontWeight="bold" letterSpacing="widest">
          CONECTANDO CON LA BASE ESPACIAL...
        </Text>
      </VStack>
    </Center>
  );

  if (error) return (
    <Center h="60vh">
      <VStack gap={4}>
        <Text color="red.400" fontWeight="bold">ERROR EN LA CONEXIÓN ESPACIAL</Text>
        <Text color="gray.500" fontSize="sm">La señal se ha perdido entre las estrellas</Text>
      </VStack>
    </Center>
  );

  return (
    <Box p={5} minH="100vh">
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
        {data?.map((item, index) => <PhotoCard key={index} item={item} />)}
      </SimpleGrid>
    </Box>
  );
};