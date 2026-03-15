import { Stack, Text } from "@chakra-ui/react";

export const SpaceForm = ({ label, children }) => (
  <Stack gap={2}>
    <Text fontWeight="bold" fontSize="sm" color="teal.100">{label}</Text>
    {children}
  </Stack>
);