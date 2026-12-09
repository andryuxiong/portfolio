import { Box, Heading, SimpleGrid, VStack, Text, Container, useColorModeValue } from '@chakra-ui/react';
import {
  FaPython,
  FaJava,
  FaReact,
  FaGitAlt,
  FaDatabase,
  FaHtml5,
  FaRobot,
  FaAws,
  FaDocker,
  FaLinux,
  FaPhp,
} from 'react-icons/fa';
import {
  SiCplusplus,
  SiMysql,
  SiSpring,
  SiNextdotjs,
  SiFastapi,
  SiTensorflow,
  SiTypescript,
  SiPostgresql,
  SiElectron,
  SiSupabase,
  SiSqlite,
  SiGithubactions,
} from 'react-icons/si';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);

const skills = [
  {
    group: 'Languages',
    items: [
      { name: 'Python', icon: FaPython },
      { name: 'TypeScript/JS', icon: SiTypescript },
      { name: 'SQL', icon: FaDatabase },
      { name: 'Java', icon: FaJava },
      { name: 'C++', icon: SiCplusplus },
      { name: 'PHP', icon: FaPhp },
      { name: 'HTML/CSS', icon: FaHtml5 },
    ],
  },
  {
    group: 'Frameworks & Backend',
    items: [
      { name: 'FastAPI', icon: SiFastapi },
      { name: 'React', icon: FaReact },
      { name: 'Electron', icon: SiElectron },
      { name: 'React Native', icon: FaReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'Expo', icon: FaReact },
      { name: 'Spring Boot', icon: SiSpring },
      { name: 'SQLAlchemy', icon: FaDatabase },
    ],
  },
  {
    group: 'Cloud & Data',
    items: [
      { name: 'AWS', icon: FaAws },
      { name: 'Docker', icon: FaDocker },
      { name: 'GitHub Actions', icon: SiGithubactions },
      { name: 'Git/GitHub', icon: FaGitAlt },
      { name: 'Linux', icon: FaLinux },
      { name: 'PostgreSQL / PostGIS', icon: SiPostgresql },
      { name: 'MySQL', icon: SiMysql },
      { name: 'SQLite / Supabase', icon: SiSupabase },
    ],
  },
  {
    group: 'AI & Retrieval',
    items: [
      { name: 'RAG', icon: FaRobot },
      { name: 'Knowledge Graphs', icon: FaDatabase },
      { name: 'Vector DBs / Chroma', icon: SiSqlite },
      { name: 'llama.cpp / LLMs', icon: FaRobot },
      { name: 'QLoRA', icon: FaRobot },
      { name: 'RAGAS', icon: FaRobot },
      { name: 'TensorFlow', icon: SiTensorflow },
      { name: 'NumPy / Pandas', icon: FaPython },
    ],
  },
];

const SkillItem = ({ name, icon: Icon, bgColor, hoverBgColor, iconColor }) => (
  <VStack
    spacing={2}
    p={3}
    borderRadius="lg"
    bg={bgColor}
    textAlign="center"
    _hover={{
      bg: hoverBgColor,
      transform: 'scale(1.05)',
      transition: 'all 0.2s ease-in-out',
    }}
  >
    <Icon size={24} color={iconColor} />
    <Text fontWeight="medium" fontSize="sm">
      {name}
    </Text>
  </VStack>
);

const Skills = () => {
  const accentColor = useColorModeValue('minimal.accent', 'minimal.secondary.dark');
  const cardBg = useColorModeValue('white', 'gray.800');
  const cardBorder = useColorModeValue('gray.200', 'gray.700');
  const skillBg = useColorModeValue('gray.50', 'gray.700');
  const skillHoverBg = useColorModeValue('gray.100', 'gray.600');
  const iconColor = useColorModeValue('minimal.accent', 'minimal.text.dark');

  return (
    <Box py={12} id="skills">
      <Container maxW="container.md">
        <Heading
          as="h2"
          size="lg"
          textAlign="center"
          mb={8}
          color={accentColor}
          position="relative"
          _after={{
            content: '""',
            position: 'absolute',
            bottom: '-10px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '60px',
            height: '4px',
            bg: accentColor,
            borderRadius: 'full',
          }}
        >
          Skills
        </Heading>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6} w="100%">
          {skills.map((group, groupIndex) => (
            <MotionBox
              key={group.group}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <Box
                bg={cardBg}
                borderRadius="xl"
                p={6}
                boxShadow="lg"
                border="1px solid"
                borderColor={cardBorder}
                h="100%"
                _hover={{
                  transform: 'translateY(-2px)',
                  boxShadow: 'xl',
                  transition: 'all 0.2s ease-in-out',
                }}
              >
                <Heading
                  as="h3"
                  size="md"
                  mb={6}
                  color={accentColor}
                  textAlign="center"
                  fontWeight="semibold"
                >
                  {group.group}
                </Heading>
                <SimpleGrid columns={2} spacing={4}>
                  {group.items.map((skill, index) => (
                    <MotionBox
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      viewport={{ once: true }}
                    >
                      <SkillItem
                        {...skill}
                        bgColor={skillBg}
                        hoverBgColor={skillHoverBg}
                        iconColor={iconColor}
                      />
                    </MotionBox>
                  ))}
                </SimpleGrid>
              </Box>
            </MotionBox>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default Skills;
