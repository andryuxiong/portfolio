import { Box, Button, Container, Heading, Text, useColorModeValue, VStack } from '@chakra-ui/react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  const mutedColor = useColorModeValue('minimal.secondary.light', 'minimal.secondary.dark');
  const highlightColor = useColorModeValue('#0F766E', '#34D399');
  const buttonBg = useColorModeValue('#0F172A', '#F8FAFC');
  const buttonColor = useColorModeValue('#FFFFFF', '#09090B');

  return (
    <Box minH="72vh" pt={{ base: '120px', md: '150px' }} pb={16}>
      <Container maxW="container.md" px={{ base: 5, md: 8 }}>
        <VStack align="start" spacing={4}>
          <Text fontFamily="mono" fontSize="xs" fontWeight="600" color={highlightColor} textTransform="uppercase">
            404
          </Text>
          <Heading as="h1" fontSize={{ base: '3xl', md: '5xl' }} letterSpacing="-0.04em">
            Page not found
          </Heading>
          <Text color={mutedColor} fontSize="md" maxW="480px">
            This page may have moved, or the address may be incorrect.
          </Text>
          <Button
            as={Link}
            to="/"
            mt={2}
            borderRadius="full"
            px={6}
            bg={buttonBg}
            color={buttonColor}
            _hover={{ opacity: 0.9 }}
          >
            Back to home
          </Button>
        </VStack>
      </Container>
    </Box>
  );
}
