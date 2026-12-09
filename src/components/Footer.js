import {
  Box,
  Container,
  Flex,
  HStack,
  IconButton,
  Link as ChakraLink,
  Text,
  useColorModeValue,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { PROFILE } from '../data/profile';

const Footer = () => {
  const borderColor = useColorModeValue('minimal.border.light', 'minimal.border.dark');
  const textColor = useColorModeValue('minimal.text.light', 'minimal.text.dark');
  const mutedColor = useColorModeValue('minimal.secondary.light', 'minimal.secondary.dark');
  const hoverBg = useColorModeValue('rgba(15, 23, 42, 0.06)', 'rgba(255, 255, 255, 0.08)');

  return (
    <Box
      as="footer"
      id="footer"
      borderTop="1px solid"
      borderColor={borderColor}
      py={{ base: 10, md: 12 }}
      mt={8}
    >
      <Container maxW="1120px" px={{ base: 5, md: 8 }}>
        <Flex
          direction={{ base: 'column', md: 'row' }}
          justify="space-between"
          align={{ base: 'flex-start', md: 'center' }}
          gap={6}
        >
          <Box>
            <Text fontWeight="700" fontSize="md" letterSpacing="-0.02em" color={textColor}>
              {PROFILE.name}
            </Text>
            <Text fontSize="sm" color={mutedColor} mt={1}>
              {PROFILE.location} · {PROFILE.availability}
            </Text>
          </Box>

          <HStack spacing={5} flexWrap="wrap" fontSize="sm" color={mutedColor}>
            <ChakraLink as={RouterLink} to="/" _hover={{ color: textColor }}>
              Home
            </ChakraLink>
            <ChakraLink as={RouterLink} to="/projects" _hover={{ color: textColor }}>
              Projects
            </ChakraLink>
            <ChakraLink as={RouterLink} to="/about" _hover={{ color: textColor }}>
              About
            </ChakraLink>
            <ChakraLink href={PROFILE.resumeUrl} isExternal _hover={{ color: textColor }}>
              Resume
            </ChakraLink>
            <ChakraLink as={RouterLink} to="/#contact" _hover={{ color: textColor }}>
              Get in touch
            </ChakraLink>
          </HStack>

          <HStack spacing={2}>
            <IconButton
              as="a"
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              icon={<FaLinkedin />}
              aria-label="LinkedIn"
              variant="ghost"
              size="md"
              borderRadius="full"
              color={textColor}
              _hover={{ bg: hoverBg }}
            />
            <IconButton
              as="a"
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              icon={<FaGithub />}
              aria-label="GitHub"
              variant="ghost"
              size="md"
              borderRadius="full"
              color={textColor}
              _hover={{ bg: hoverBg }}
            />
            <IconButton
              as="a"
              href={PROFILE.emailHref}
              icon={<FaEnvelope />}
              aria-label="Email"
              variant="ghost"
              size="md"
              borderRadius="full"
              color={textColor}
              _hover={{ bg: hoverBg }}
            />
          </HStack>
        </Flex>

        <Flex
          mt={8}
          pt={6}
          borderTop="1px solid"
          borderColor={borderColor}
          justify="space-between"
          align={{ base: 'flex-start', sm: 'center' }}
          direction={{ base: 'column', sm: 'row' }}
          gap={2}
          fontSize="xs"
          fontFamily="mono"
          color={mutedColor}
        >
          <Text>© 2026 {PROFILE.name}</Text>
          <Text>Built with React & Chakra UI</Text>
        </Flex>
      </Container>
    </Box>
  );
};

export default Footer;
