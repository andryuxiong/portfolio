import {
  Box,
  Container,
  Flex,
  Heading,
  HStack,
  Icon,
  SimpleGrid,
  Tag,
  TagLabel,
  Text,
  useColorModeValue,
} from '@chakra-ui/react';
import { FiCloud, FiCode, FiCpu, FiLayers } from 'react-icons/fi';

const skillGroups = [
  {
    title: 'Languages',
    summary: 'Core programming and query languages used across backend, UI, and systems work.',
    icon: FiCode,
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Java', 'C++', 'PHP', 'HTML/CSS'],
  },
  {
    title: 'AI & Retrieval',
    summary: 'Production retrieval pipelines, local inference, fine-tuning, and evaluation frameworks.',
    icon: FiCpu,
    items: [
      'RAG',
      'Knowledge Graphs',
      'Vector Databases',
      'Local LLM Inference',
      'llama.cpp',
      'QLoRA',
      'Chroma',
      'RAGAS',
      'TensorFlow',
      'NumPy',
      'Pandas',
    ],
  },
  {
    title: 'Frameworks & Backend',
    summary: 'Full-stack web, desktop, mobile, and API frameworks.',
    icon: FiLayers,
    items: [
      'FastAPI',
      'React',
      'Electron',
      'React Native',
      'Next.js',
      'Expo',
      'Spring Boot',
      'SQLAlchemy',
    ],
  },
  {
    title: 'Cloud & Data',
    summary: 'Cloud services, containerization, CI/CD, and relational/geospatial data stores.',
    icon: FiCloud,
    items: [
      'AWS (Lambda, API Gateway, S3, DynamoDB, EC2, IAM, CloudFront)',
      'Docker',
      'GitHub Actions',
      'Git / GitHub',
      'Linux',
      'PostgreSQL',
      'PostGIS',
      'MySQL',
      'SQLite',
      'Supabase',
    ],
  },
];

const Skills = () => {
  const surfaceBg = useColorModeValue('minimal.surface.light', 'minimal.surface.dark');
  const subtleBg = useColorModeValue('minimal.subtle.light', 'minimal.subtle.dark');
  const borderColor = useColorModeValue('minimal.border.light', 'minimal.border.dark');
  const headingColor = useColorModeValue('minimal.text.light', 'minimal.text.dark');
  const mutedColor = useColorModeValue('minimal.secondary.light', 'minimal.secondary.dark');
  const highlightColor = useColorModeValue('#0F766E', '#34D399');
  const iconBg = useColorModeValue('rgba(15, 118, 110, 0.10)', 'rgba(52, 211, 153, 0.12)');
  const tagColor = useColorModeValue('#1E293B', '#E2E8F0');
  const cardShadow = useColorModeValue(
    '0 10px 30px rgba(15, 23, 42, 0.05)',
    '0 14px 36px rgba(0, 0, 0, 0.30)'
  );

  return (
    <Box as="section" id="skills" py={{ base: 12, md: 16 }}>
      <Container maxW="1120px" px={{ base: 5, md: 8 }}>
        <Box mb={{ base: 7, md: 9 }} maxW="660px">
          <Text
            fontFamily="mono"
            fontSize="xs"
            fontWeight="600"
            letterSpacing="0.08em"
            textTransform="uppercase"
            color={highlightColor}
            mb={2}
          >
            Technical Stack
          </Text>
          <Heading
            as="h2"
            fontSize={{ base: '2xl', md: '3xl' }}
            letterSpacing="-0.035em"
            color={headingColor}
            mb={2}
          >
            Tools I build and ship with.
          </Heading>
          <Text fontSize="md" color={mutedColor}>
            Aligned directly with my résumé and production work across full-stack, mobile, cloud, and applied AI.
          </Text>
        </Box>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5} w="100%">
          {skillGroups.map((group) => (
            <Box
              key={group.title}
              bg={surfaceBg}
              borderRadius="2xl"
              p={{ base: 5, md: 6 }}
              boxShadow={cardShadow}
              border="1px solid"
              borderColor={borderColor}
            >
              <HStack spacing={3} mb={2.5} align="center">
                <Flex
                  w="34px"
                  h="34px"
                  borderRadius="lg"
                  bg={iconBg}
                  color={highlightColor}
                  align="center"
                  justify="center"
                  flexShrink={0}
                >
                  <Icon as={group.icon} boxSize={4} />
                </Flex>
                <Heading as="h3" fontSize="lg" letterSpacing="-0.02em" color={headingColor}>
                  {group.title}
                </Heading>
              </HStack>

              <Text fontSize="sm" color={mutedColor} mb={4} lineHeight="1.6">
                {group.summary}
              </Text>

              <Flex wrap="wrap" gap={2}>
                {group.items.map((skill) => (
                  <Tag
                    key={skill}
                    size="md"
                    borderRadius="lg"
                    bg={subtleBg}
                    color={tagColor}
                    fontFamily="mono"
                    fontSize="12px"
                    fontWeight="500"
                    px={3}
                    py={1.5}
                    whiteSpace="normal"
                    lineHeight="1.4"
                  >
                    <TagLabel>{skill}</TagLabel>
                  </Tag>
                ))}
              </Flex>
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default Skills;
