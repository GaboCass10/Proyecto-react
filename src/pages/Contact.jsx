import { Box, Button, Input, Textarea, VStack, Heading, Container } from "@chakra-ui/react";
import { useRef } from "react";
import { Planets } from "../components/Planets"; 
import { SpaceForm } from "../components/SpaceForm"; 

export const Contact = () => {
  const nameRef = useRef();
  const emailRef = useRef();
  const messageRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Gracias ${nameRef.current.value}, mensaje enviado.`);
    e.target.reset();
  };

  const inputStyles = { bg: "gray.900", color: "white", border: "1px solid", borderColor: "gray.600", _placeholder: { color: "gray.500" }, _focus: { borderColor: "teal.400", bg: "gray.950" } };

  return (
    <Box position="relative" minH="90vh" overflow="hidden" pt={10} pb={20}>
      <Planets top="10vh" right="-5vw" size="300px" bg="radial-gradient(circle at 30% 30%, #f0f0f0, #808080)" shadow="0 0 60px rgba(255,255,255,0.3)" filter="blur(1px)" />
      <Planets bottom="-10vh" left="-10vw" size="500px" bg="radial-gradient(circle at 30% 30%, #ff9a9e, #a1887f)" opacity={0.6} filter="blur(2px)" />
      <Planets top="40vh" left="10vw" size="150px" bg="radial-gradient(circle at 30% 30%, #4facfe, #00f2fe)" shadow="0 0 30px rgba(79,172,254,0.5)" ring />

      <Container maxW="600px" position="relative" zIndex={1}>
        <Box p={8} bg="rgba(23, 25, 35, 0.9)" borderRadius="2xl" shadow="2xl" border="1px solid" borderColor="gray.700" backdropFilter="blur(5px)">
          <form onSubmit={handleSubmit}>
            <VStack gap={6} align="stretch">
              <Heading size="xl" textAlign="center" color="teal.300">Contacta con la Base</Heading>
              <SpaceForm label="Nombre"><Input ref={nameRef} placeholder="Nombre y Apellidos" {...inputStyles} required /></SpaceForm>
              <SpaceForm label="Correo"><Input ref={emailRef} type="email" placeholder="email@nasa.space.com" {...inputStyles} required /></SpaceForm>
              <SpaceForm label="Mensaje"><Textarea ref={messageRef} placeholder="Escribe tu mensaje a las estrellas" {...inputStyles} rows={5} required /></SpaceForm>
              <Button type="submit" colorPalette="teal" size="lg">Enviar 🚀</Button>
            </VStack>
          </form>
        </Box>
      </Container>
    </Box>
  );
};