import { useEffect } from 'react';
import {
  Box,
  Container,
  Flex,
  HStack,
  Icon,
  IconButton,
  Link as ChakraLink,
  Stack,
  Text,
  useColorMode,
  useColorModeValue,
  useDisclosure,
} from '@chakra-ui/react';
import { CloseIcon, HamburgerIcon } from '@chakra-ui/icons';
import { FiArrowUpRight, FiFileText } from 'react-icons/fi';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { PROFILE } from '../data/profile';

const navLinks = [
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/#contact' },
];

export default function NavBar() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { colorMode } = useColorMode();
  const location = useLocation();

  useEffect(() => {
    onClose();
  }, [location.key, onClose]);

  const headerBg = useColorModeValue('rgba(250, 249, 246, 0.88)', 'rgba(9, 9, 11, 0.88)');
  const mobileSurface = useColorModeValue('minimal.surface.light', 'minimal.surface.dark');
  const borderColor = useColorModeValue('minimal.border.light', 'minimal.border.dark');
  const textColor = useColorModeValue('minimal.text.light', 'minimal.text.dark');
  const mutedColor = useColorModeValue('minimal.secondary.light', 'minimal.secondary.dark');
  const activeBg = useColorModeValue('rgba(15, 23, 42, 0.08)', 'rgba(255, 255, 255, 0.12)');
  const hoverBg = useColorModeValue('rgba(15, 23, 42, 0.05)', 'rgba(255, 255, 255, 0.07)');
  const monogramBg = useColorModeValue('#0F172A', '#F8FAFC');
  const monogramColor = useColorModeValue('#FFFFFF', '#09090B');
  const resumeBg = useColorModeValue('#0F172A', '#F8FAFC');
  const resumeColor = useColorModeValue('#FFFFFF', '#09090B');
  const resumeHoverBg = useColorModeValue('#1E293B', '#E2E8F0');

  const isRouteActive = (to) => {
    if (to === '/projects') return location.pathname === '/projects';
    if (to === '/about') return location.pathname === '/about' || location.pathname === '/ask-andrew';
    if (to === '/#contact') return location.pathname === '/' && location.hash === '#contact';
    return false;
  };

  return (
    <Box
      as="header"
      bg={headerBg}
      backdropFilter="blur(14px)"
      borderBottom="1px solid"
      borderColor={borderColor}
      position="fixed"
      top={0}
      width="100%"
      zIndex={999}
    >
      <Container maxW="1120px" px={{ base: 4, md: 8 }}>
        <Flex h="68px" alignItems="center" justifyContent="space-between">
          {/* Brand Logo */}
          <ChakraLink
            as={RouterLink}
            to="/"
            aria-label="Andrew Xiong home"
            onClick={onClose}
            display="inline-flex"
            alignItems="center"
            gap={3}
            _hover={{ textDecoration: 'none', opacity: 0.85 }}
            transition="opacity 0.2s ease"
          >
            <Flex
              w="34px"
              h="34px"
              borderRadius="10px"
              bg={monogramBg}
              color={monogramColor}
              align="center"
              justify="center"
              fontWeight="800"
              fontSize="sm"
              letterSpacing="-0.04em"
            >
              {PROFILE.initials}
            </Flex>
            <Text
              fontWeight="700"
              fontSize="md"
              letterSpacing="-0.03em"
              color={textColor}
              display={{ base: 'none', sm: 'block' }}
            >
              {PROFILE.name}
            </Text>
          </ChakraLink>

          {/* Desktop Navigation */}
          <HStack
            as="nav"
            aria-label="Main navigation"
            spacing={1.5}
            alignItems="center"
            display={{ base: 'none', md: 'flex' }}
          >
            {navLinks.map(({ label, to }) => {
              const active = isRouteActive(to);
              return (
                <ChakraLink
                  key={label}
                  as={RouterLink}
                  to={to}
                  onClick={onClose}
                  px={3.5}
                  py={2}
                  rounded="full"
                  fontSize="sm"
                  fontWeight={active ? '600' : '500'}
                  color={active ? textColor : mutedColor}
                  bg={active ? activeBg : 'transparent'}
                  aria-current={active ? 'page' : undefined}
                  transition="all 0.18s ease"
                  _hover={{
                    textDecoration: 'none',
                    bg: active ? activeBg : hoverBg,
                    color: textColor,
                  }}
                >
                  {label}
                </ChakraLink>
              );
            })}

            <Box w="1px" h="18px" bg={borderColor} mx={1.5} aria-hidden="true" />

            <ChakraLink
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              px={4}
              py={2}
              rounded="full"
              fontSize="sm"
              fontWeight="600"
              bg={resumeBg}
              color={resumeColor}
              display="inline-flex"
              alignItems="center"
              gap={1.5}
              transition="all 0.18s ease"
              _hover={{
                textDecoration: 'none',
                bg: resumeHoverBg,
                transform: 'translateY(-1px)',
              }}
            >
              <Icon as={FiFileText} boxSize={3.5} />
              <Text as="span">Resume</Text>
              <Icon as={FiArrowUpRight} boxSize={3.5} />
            </ChakraLink>

            <Box pl={1}>
              <ThemeToggle />
            </Box>
          </HStack>

          {/* Mobile Controls */}
          <HStack spacing={2} display={{ base: 'flex', md: 'none' }}>
            <ThemeToggle />
            <IconButton
              size="sm"
              w="36px"
              h="36px"
              borderRadius="full"
              border="1px solid"
              borderColor={borderColor}
              icon={isOpen ? <CloseIcon boxSize={3} /> : <HamburgerIcon boxSize={4} />}
              aria-label="Toggle Menu"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              onClick={isOpen ? onClose : onOpen}
              color={textColor}
              variant="ghost"
              _hover={{ bg: hoverBg }}
            />
          </HStack>
        </Flex>

        {/* Mobile Drawer */}
        {isOpen && (
          <Box
            pb={5}
            pt={3}
            px={3}
            mb={3}
            display={{ md: 'none' }}
            bg={mobileSurface}
            border="1px solid"
            borderColor={borderColor}
            borderRadius="2xl"
            boxShadow="0 18px 40px rgba(0, 0, 0, 0.16)"
          >
            <Stack as="nav" id="mobile-navigation" aria-label="Mobile navigation" spacing={1.5}>
              {navLinks.map(({ label, to }) => {
                const active = isRouteActive(to);
                return (
                  <ChakraLink
                    key={label}
                    as={RouterLink}
                    to={to}
                    onClick={onClose}
                    px={4}
                    py={2.5}
                    rounded="xl"
                    fontSize="md"
                    fontWeight={active ? '600' : '500'}
                    color={active ? textColor : mutedColor}
                    bg={active ? activeBg : 'transparent'}
                    _hover={{ textDecoration: 'none', bg: hoverBg, color: textColor }}
                  >
                    {label}
                  </ChakraLink>
                );
              })}

              <Box pt={2}>
                <ChakraLink
                  onClick={onClose}
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  px={4}
                  py={2.5}
                  rounded="xl"
                  fontSize="md"
                  fontWeight="600"
                  bg={resumeBg}
                  color={resumeColor}
                  display="flex"
                  alignItems="center"
                  justifyContent="space-between"
                  _hover={{ textDecoration: 'none', bg: resumeHoverBg }}
                >
                  <HStack spacing={2}>
                    <Icon as={FiFileText} boxSize={4} />
                    <Text as="span">Resume</Text>
                  </HStack>
                  <Icon as={FiArrowUpRight} boxSize={4} />
                </ChakraLink>
              </Box>

              <Flex
                pt={3}
                mt={1}
                px={2}
                borderTop="1px solid"
                borderColor={borderColor}
                align="center"
                justify="space-between"
              >
                <Text fontSize="xs" fontFamily="mono" color={mutedColor}>
                  Theme: {colorMode === 'light' ? 'Light' : 'Dark'}
                </Text>
                <ThemeToggle />
              </Flex>
            </Stack>
          </Box>
        )}
      </Container>
    </Box>
  );
}
