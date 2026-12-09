import {
  Badge,
  Box,
  Container,
  Flex,
  Heading,
  HStack,
  Image,
  ListItem,
  SimpleGrid,
  Tag,
  TagLabel,
  Text,
  UnorderedList,
  useColorModeValue,
  VStack,
} from '@chakra-ui/react';
import trustedLogo from '../assets/projects/trusted-logo.png';
import { EDUCATION } from '../data/profile';

const internshipTech = [
  'Python',
  'TypeScript',
  'React',
  'Electron',
  'FastAPI',
  'RAG',
  'Knowledge Graphs',
  'llama.cpp',
  'QLoRA',
  'LLaMA · Qwen · Mixtral',
];

const internshipMetrics = [
  '86% retrieval accuracy',
  '30+ engineers adopting',
  '70% less manual prep',
  '$0 per-token API cost',
];

const internshipHighlights = [
  'Engineered and shipped full-stack desktop and web applications with Electron, React, TypeScript, and FastAPI, integrating local open-source LLM streaming via llama.cpp to generate editable LaTeX, SVG, and PDF outputs at zero per-token API cost.',
  'Built internal RAG and graph-database Q&A systems over semiconductor datasheets and process design kits (PDKs), reaching 86% retrieval accuracy on internal benchmarks and adoption by 30+ engineers.',
  'Automated document ingestion and preprocessing pipelines (text extraction, chunking, and semantic tagging) for datasheets and PDKs, cutting manual preparation workload by 70%.',
  'Developed a domain-adapted LLM parser for Liberty (.lib) hardware files to extract structured specifications directly, reducing reliance on costly EDA tools.',
  'Fine-tuned locally hosted LLMs with QLoRA and benchmarked LLaMA, Qwen, and Mixtral models to balance token efficiency and inference latency for production deployment.',
];

const RelevantWorkExperience = () => {
  const surfaceBg = useColorModeValue('minimal.surface.light', 'minimal.surface.dark');
  const subtleBg = useColorModeValue('minimal.subtle.light', 'minimal.subtle.dark');
  const borderColor = useColorModeValue('minimal.border.light', 'minimal.border.dark');
  const headingColor = useColorModeValue('minimal.text.light', 'minimal.text.dark');
  const mutedColor = useColorModeValue('minimal.secondary.light', 'minimal.secondary.dark');
  const highlightBg = useColorModeValue('rgba(15, 118, 110, 0.10)', 'rgba(52, 211, 153, 0.12)');
  const highlightColor = useColorModeValue('#0F766E', '#34D399');
  const tagColor = useColorModeValue('#334155', '#CBD5E1');
  const cardShadow = useColorModeValue(
    '0 10px 30px rgba(15, 23, 42, 0.05)',
    '0 14px 36px rgba(0, 0, 0, 0.30)'
  );

  return (
    <Box as="section" id="relevant-work-experience" py={{ base: 12, md: 16 }}>
      <Container maxW="1120px" px={{ base: 5, md: 8 }}>
        {/* Section Header */}
        <Box mb={{ base: 7, md: 9 }}>
          <Text
            fontFamily="mono"
            fontSize="xs"
            fontWeight="600"
            letterSpacing="0.08em"
            textTransform="uppercase"
            color={highlightColor}
            mb={2}
          >
            Experience
          </Text>
          <Heading
            as="h2"
            fontSize={{ base: '2xl', md: '3xl' }}
            letterSpacing="-0.035em"
            color={headingColor}
          >
            Where I&apos;ve shipped production software.
          </Heading>
        </Box>

        {/* Primary Experience Card */}
        <Box
          bg={surfaceBg}
          border="1px solid"
          borderColor={borderColor}
          borderRadius="2xl"
          p={{ base: 5, md: 8 }}
          boxShadow={cardShadow}
        >
          <Flex
            direction={{ base: 'column', md: 'row' }}
            justify="space-between"
            align={{ base: 'flex-start', md: 'center' }}
            gap={4}
            pb={6}
            borderBottom="1px solid"
            borderColor={borderColor}
          >
            <Flex direction={{ base: 'column', sm: 'row' }} align={{ base: 'flex-start', sm: 'center' }} gap={4}>
              <Box
                bg="white"
                border="1px solid"
                borderColor="rgba(15, 23, 42, 0.10)"
                borderRadius="xl"
                px={3.5}
                py={2}
                flexShrink={0}
              >
                <Image
                  src={trustedLogo}
                  alt="Trusted Semiconductor Solutions logo"
                  h={{ base: '28px', md: '34px' }}
                  w="auto"
                  objectFit="contain"
                />
              </Box>
              <Box>
                <Heading as="h3" fontSize={{ base: 'lg', md: 'xl' }} letterSpacing="-0.02em" color={headingColor}>
                  AI Software Engineer Intern
                </Heading>
                <Text fontSize="md" fontWeight="500" color={mutedColor}>
                  Trusted Semiconductor Solutions
                </Text>
              </Box>
            </Flex>

            <VStack align={{ base: 'flex-start', md: 'flex-end' }} spacing={0.5} flexShrink={0}>
              <Text fontFamily="mono" fontSize="xs" fontWeight="600" color={headingColor}>
                May 2025 – August 2025
              </Text>
              <Text fontFamily="mono" fontSize="xs" color={mutedColor}>
                Minneapolis, MN
              </Text>
            </VStack>
          </Flex>

          {/* Verified Impact Chips */}
          <Flex wrap="wrap" gap={2} mt={5} mb={5}>
            {internshipMetrics.map((metric) => (
              <Badge
                key={metric}
                bg={highlightBg}
                color={highlightColor}
                fontFamily="mono"
                fontSize="11px"
                fontWeight="600"
                px={3}
                py={1}
                borderRadius="full"
                textTransform="none"
              >
                {metric}
              </Badge>
            ))}
          </Flex>

          {/* Web-adapted Bullets */}
          <UnorderedList spacing={3} pl={4} color={mutedColor} fontSize={{ base: 'sm', md: 'md' }} lineHeight="1.7">
            {internshipHighlights.map((item) => (
              <ListItem key={item}>{item}</ListItem>
            ))}
          </UnorderedList>

          {/* Tech Stack */}
          <Flex wrap="wrap" gap={2} mt={6} pt={5} borderTop="1px solid" borderColor={borderColor}>
            {internshipTech.map((tech) => (
              <Tag
                key={tech}
                size="sm"
                borderRadius="md"
                bg={subtleBg}
                color={tagColor}
                fontFamily="mono"
                fontSize="11px"
                px={2.5}
                py={1}
              >
                <TagLabel>{tech}</TagLabel>
              </Tag>
            ))}
          </Flex>
        </Box>

        {/* Education Band */}
        <Box mt={{ base: 10, md: 12 }} id="education">
          <Text
            fontFamily="mono"
            fontSize="xs"
            fontWeight="600"
            letterSpacing="0.08em"
            textTransform="uppercase"
            color={highlightColor}
            mb={4}
          >
            Education
          </Text>

          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
            {EDUCATION.map((edu) => (
              <Box
                key={edu.school}
                bg={surfaceBg}
                border="1px solid"
                borderColor={borderColor}
                borderRadius="2xl"
                p={{ base: 5, md: 6 }}
                boxShadow={cardShadow}
              >
                <Flex justify="space-between" align="flex-start" gap={3} flexWrap="wrap">
                  <Box>
                    <Heading as="h3" fontSize="lg" letterSpacing="-0.02em" color={headingColor}>
                      {edu.school}
                    </Heading>
                    <Text fontSize="sm" fontWeight="500" color={mutedColor} mt={0.5}>
                      {edu.degree}
                    </Text>
                  </Box>

                  <Badge
                    bg={highlightBg}
                    color={highlightColor}
                    fontFamily="mono"
                    fontSize="11px"
                    fontWeight="600"
                    px={2.5}
                    py={1}
                    borderRadius="full"
                    textTransform="none"
                  >
                    {edu.honor}
                  </Badge>
                </Flex>

                <HStack spacing={2} mt={3} fontFamily="mono" fontSize="xs" color={mutedColor}>
                  <Text>{edu.graduation}</Text>
                  <Text aria-hidden="true">·</Text>
                  <Text>{edu.location}</Text>
                </HStack>

                {edu.coursework.length > 0 && (
                  <Box mt={4} pt={4} borderTop="1px solid" borderColor={borderColor}>
                    <Text fontSize="xs" fontWeight="600" color={headingColor} mb={2}>
                      Core Coursework
                    </Text>
                    <Flex wrap="wrap" gap={1.5}>
                      {edu.coursework.map((course) => (
                        <Tag
                          key={course}
                          size="sm"
                          borderRadius="md"
                          bg={subtleBg}
                          color={tagColor}
                          fontSize="11px"
                          px={2.5}
                          py={1}
                        >
                          <TagLabel>{course}</TagLabel>
                        </Tag>
                      ))}
                    </Flex>
                  </Box>
                )}
              </Box>
            ))}
          </SimpleGrid>
        </Box>
      </Container>
    </Box>
  );
};

export default RelevantWorkExperience;
