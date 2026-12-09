import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  Icon,
  Image,
  Link,
  SimpleGrid,
  Stack,
  Text,
  useColorModeValue,
  VStack,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowRight, FiArrowUpRight, FiFileText, FiMapPin } from 'react-icons/fi';
import personalPhoto from '../components/personalphoto.PNG';
import Skills from '../sections/Skills';
import ProjectCard from '../components/ProjectCard';
import RelevantWorkExperience from '../sections/RelevantWorkExperience';
import Contact from '../sections/Contact';
import projects, { featuredProjects } from '../data/projects';
import { IMPACT_HIGHLIGHTS, PROFILE } from '../data/profile';

function Home() {
  const surfaceBg = useColorModeValue('minimal.surface.light', 'minimal.surface.dark');
  const subtleBg = useColorModeValue('minimal.subtle.light', 'minimal.subtle.dark');
  const textColor = useColorModeValue('minimal.text.light', 'minimal.text.dark');
  const mutedColor = useColorModeValue('minimal.secondary.light', 'minimal.secondary.dark');
  const borderColor = useColorModeValue('minimal.border.light', 'minimal.border.dark');
  const highlightColor = useColorModeValue('#0F766E', '#34D399');
  const highlightBg = useColorModeValue('rgba(15, 118, 110, 0.10)', 'rgba(52, 211, 153, 0.12)');
  const primaryBtnBg = useColorModeValue('#0F172A', '#F8FAFC');
  const primaryBtnColor = useColorModeValue('#FFFFFF', '#09090B');
  const primaryBtnHover = useColorModeValue('#1E293B', '#E2E8F0');
  const ghostHoverBg = useColorModeValue('rgba(15, 23, 42, 0.06)', 'rgba(255, 255, 255, 0.08)');
  const dotOpacity = useColorModeValue(0.05, 0.07);
  const heroGlow = useColorModeValue(
    'radial-gradient(60% 45% at 75% 10%, rgba(15, 118, 110, 0.08) 0%, rgba(250, 249, 246, 0) 70%)',
    'radial-gradient(60% 45% at 75% 10%, rgba(52, 211, 153, 0.10) 0%, rgba(9, 9, 11, 0) 70%)'
  );
  const cardShadow = useColorModeValue(
    '0 14px 36px rgba(15, 23, 42, 0.06)',
    '0 18px 44px rgba(0, 0, 0, 0.36)'
  );

  const socialLinks = [
    { icon: FaGithub, href: PROFILE.githubUrl, label: 'GitHub', external: true },
    { icon: FaLinkedin, href: PROFILE.linkedinUrl, label: 'LinkedIn', external: true },
    { icon: FaEnvelope, href: PROFILE.emailHref, label: 'Email', external: false },
  ];

  return (
    <Box minH="100vh" position="relative" overflowX="clip">
      {/* Subtle ambient background */}
      <Box
        position="absolute"
        top={0}
        left={0}
        right={0}
        h="640px"
        backgroundImage={heroGlow}
        pointerEvents="none"
        zIndex={0}
      />
      <Box
        position="absolute"
        inset={0}
        opacity={dotOpacity}
        backgroundImage="radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)"
        backgroundSize="32px 32px"
        pointerEvents="none"
        zIndex={0}
      />

      {/* Hero Section */}
      <Box
        as="section"
        pt={{ base: '98px', md: '132px' }}
        pb={{ base: 10, md: 14 }}
        position="relative"
        zIndex={1}
      >
        <Container maxW="1120px" px={{ base: 5, md: 8 }}>
          <Stack
            direction={{ base: 'column', md: 'row' }}
            spacing={{ base: 8, md: 12 }}
            align={{ base: 'stretch', md: 'center' }}
            justify="space-between"
          >
            {/* Left Pitch Column */}
            <VStack align="start" spacing={0} flex="1" maxW="700px">
              {/* Availability Pill */}
              <HStack
                spacing={2}
                px={3}
                py={1.5}
                borderRadius="full"
                bg={highlightBg}
                color={highlightColor}
                mb={{ base: 5, md: 6 }}
              >
                <Box w="7px" h="7px" borderRadius="full" bg={highlightColor} flexShrink={0} />
                <Text fontFamily="mono" fontSize="xs" fontWeight="600">
                  {PROFILE.availability}
                </Text>
              </HStack>

              {/* Mobile inline portrait + Name row; Desktop large display heading */}
              <HStack spacing={4} align="center" w="100%">
                <Image
                  src={personalPhoto}
                  alt={PROFILE.name}
                  display={{ base: 'block', md: 'none' }}
                  w="64px"
                  h="64px"
                  borderRadius="2xl"
                  objectFit="cover"
                  objectPosition="center 22%"
                  border="1px solid"
                  borderColor={borderColor}
                  flexShrink={0}
                />
                <Box>
                  <Heading
                    as="h1"
                    fontSize={{ base: '4xl', sm: '5xl', md: '6xl' }}
                    lineHeight="1"
                    letterSpacing="-0.055em"
                    fontWeight="800"
                    color={textColor}
                  >
                    {PROFILE.name}
                  </Heading>
                  <HStack
                    spacing={1.5}
                    mt={1.5}
                    display={{ base: 'flex', md: 'none' }}
                    color={mutedColor}
                    fontSize="xs"
                    fontFamily="mono"
                  >
                    <Icon as={FiMapPin} boxSize={3} />
                    <Text>{PROFILE.location}</Text>
                  </HStack>
                </Box>
              </HStack>

              <Text
                mt={{ base: 5, md: 6 }}
                fontSize={{ base: 'lg', md: '2xl' }}
                fontWeight="500"
                lineHeight="1.4"
                letterSpacing="-0.025em"
                color={textColor}
              >
                {PROFILE.headline}
              </Text>

              <Text
                mt={4}
                maxW="640px"
                fontSize={{ base: 'sm', md: 'md' }}
                lineHeight="1.75"
                color={mutedColor}
              >
                {PROFILE.summary}
              </Text>

              {/* Primary Recruiter CTAs */}
              <Flex mt={{ base: 6, md: 8 }} gap={3} wrap="wrap" align="center" w="100%">
                <Button
                  as={RouterLink}
                  to="/projects"
                  size="md"
                  px={5}
                  borderRadius="full"
                  bg={primaryBtnBg}
                  color={primaryBtnColor}
                  fontWeight="600"
                  fontSize="sm"
                  rightIcon={<FiArrowRight />}
                  _hover={{ bg: primaryBtnHover, transform: 'translateY(-1px)' }}
                  transition="all 0.18s ease"
                >
                  View Projects
                </Button>

                <Button
                  as="a"
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="md"
                  px={5}
                  borderRadius="full"
                  variant="outline"
                  borderColor={borderColor}
                  bg={surfaceBg}
                  color={textColor}
                  fontWeight="600"
                  fontSize="sm"
                  leftIcon={<FiFileText />}
                  rightIcon={<FiArrowUpRight />}
                  _hover={{ bg: subtleBg, transform: 'translateY(-1px)' }}
                  transition="all 0.18s ease"
                >
                  Resume
                </Button>

                <Button
                  as={RouterLink}
                  to="/#contact"
                  size="md"
                  px={5}
                  borderRadius="full"
                  variant="ghost"
                  color={textColor}
                  fontWeight="600"
                  fontSize="sm"
                  _hover={{ bg: ghostHoverBg }}
                >
                  Get in Touch
                </Button>
              </Flex>

              {/* Social & Direct Links Row */}
              <Flex
                mt={7}
                pt={5}
                w="100%"
                borderTop="1px solid"
                borderColor={borderColor}
                gap={{ base: 4, md: 6 }}
                align="center"
                flexWrap="wrap"
              >
                <HStack spacing={3}>
                  {socialLinks.map(({ icon, href, label, external }) => (
                    <Link
                      key={label}
                      href={href}
                      isExternal={external}
                      aria-label={label}
                      p={2}
                      borderRadius="full"
                      color={textColor}
                      bg={subtleBg}
                      display="inline-flex"
                      alignItems="center"
                      justifyContent="center"
                      transition="all 0.18s ease"
                      _hover={{ opacity: 0.8, transform: 'translateY(-1px)' }}
                    >
                      <Icon as={icon} boxSize={4} />
                    </Link>
                  ))}
                </HStack>

                <HStack spacing={2} fontSize="xs" fontFamily="mono" color={mutedColor} flexWrap="wrap">
                  <Text display={{ base: 'none', md: 'inline' }}>{PROFILE.location}</Text>
                  <Text display={{ base: 'none', md: 'inline' }} aria-hidden="true">
                    ·
                  </Text>
                  <Link href={PROFILE.emailHref} color="inherit" _hover={{ color: textColor }}>
                    {PROFILE.email}
                  </Link>
                </HStack>
              </Flex>
            </VStack>

            {/* Desktop Framed Portrait Card */}
            <Box
              display={{ base: 'none', md: 'block' }}
              w="272px"
              flexShrink={0}
              bg={surfaceBg}
              border="1px solid"
              borderColor={borderColor}
              borderRadius="3xl"
              p={2.5}
              boxShadow={cardShadow}
            >
              <Box borderRadius="2xl" overflow="hidden" h="308px" bg={subtleBg}>
                <Image
                  src={personalPhoto}
                  alt={PROFILE.name}
                  w="100%"
                  h="100%"
                  objectFit="cover"
                  objectPosition="center 22%"
                />
              </Box>
              <Flex justify="space-between" align="center" px={2} pt={3} pb={1}>
                <Box>
                  <Text fontSize="xs" fontWeight="700" color={textColor}>
                    Full-Stack & Applied AI
                  </Text>
                  <Text fontSize="11px" fontFamily="mono" color={mutedColor}>
                    B.S. CS · Metro State &apos;26
                  </Text>
                </Box>
                <Box
                  w="8px"
                  h="8px"
                  borderRadius="full"
                  bg={highlightColor}
                  title="Available for new-grad roles"
                />
              </Flex>
            </Box>
          </Stack>

          {/* Verified Résumé Impact Strip */}
          <SimpleGrid
            columns={{ base: 2, lg: 4 }}
            spacing={{ base: 3, md: 4 }}
            mt={{ base: 8, md: 12 }}
          >
            {IMPACT_HIGHLIGHTS.map((item) => (
              <Box
                key={item.label}
                bg={surfaceBg}
                border="1px solid"
                borderColor={borderColor}
                borderRadius="2xl"
                p={{ base: 4, md: 5 }}
                boxShadow={cardShadow}
              >
                <Text
                  fontFamily="mono"
                  fontSize={{ base: 'xl', md: '2xl' }}
                  fontWeight="700"
                  letterSpacing="-0.03em"
                  color={textColor}
                >
                  {item.value}
                </Text>
                <Text fontSize="sm" fontWeight="600" color={textColor} mt={1}>
                  {item.label}
                </Text>
                <Text fontSize="xs" color={mutedColor} mt={0.5} lineHeight="1.5">
                  {item.detail}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Featured Projects Section */}
      <Box as="section" id="featured-projects" py={{ base: 12, md: 16 }} position="relative" zIndex={1}>
        <Container maxW="1120px" px={{ base: 5, md: 8 }}>
          <Flex
            direction={{ base: 'column', md: 'row' }}
            justify="space-between"
            align={{ base: 'flex-start', md: 'flex-end' }}
            gap={4}
            mb={{ base: 7, md: 9 }}
          >
            <Box maxW="640px">
              <Text
                fontFamily="mono"
                fontSize="xs"
                fontWeight="600"
                letterSpacing="0.08em"
                textTransform="uppercase"
                color={highlightColor}
                mb={2}
              >
                Featured Projects
              </Text>
              <Heading
                as="h2"
                fontSize={{ base: '2xl', md: '3xl' }}
                letterSpacing="-0.035em"
                color={textColor}
                mb={2}
              >
                Selected systems I&apos;ve built end to end.
              </Heading>
              <Text fontSize="md" color={mutedColor}>
                Concise highlights below—dive into full architecture and documentation via GitHub READMEs.
              </Text>
            </Box>

            <Button
              as={RouterLink}
              to="/projects"
              variant="outline"
              borderColor={borderColor}
              bg={surfaceBg}
              borderRadius="full"
              size="sm"
              px={4}
              rightIcon={<FiArrowRight />}
              fontWeight="600"
              _hover={{ bg: subtleBg }}
              flexShrink={0}
            >
              View all {projects.length} projects
            </Button>
          </Flex>

          <SimpleGrid columns={{ base: 1, lg: 3 }} spacing={6} w="100%" alignItems="stretch">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Work Experience & Education */}
      <Box position="relative" zIndex={1}>
        <RelevantWorkExperience />
      </Box>

      {/* Technical Stack */}
      <Box position="relative" zIndex={1}>
        <Skills />
      </Box>

      {/* Contact */}
      <Box position="relative" zIndex={1}>
        <Contact />
      </Box>
    </Box>
  );
}

export default Home;
