import { Box } from "@chakra-ui/react";
export const Planets = ({ top, left, right, bottom, size, bg, shadow, ring, opacity = 1, filter }) => (
  <Box position="absolute" top={top} left={left} right={right} bottom={bottom} 
       width={size} height={size} borderRadius="50%" bg={bg} boxShadow={shadow} 
       opacity={opacity} filter={filter} zIndex={0}>
    {ring && (
      <Box position="absolute" top="50%" left="50%" transform="translate(-50%, -50%) rotateX(75deg)"
           width="170%" height="170%" borderRadius="50%" border="15px solid rgba(255, 255, 255, 0.2)" />
    )}
  </Box>
);