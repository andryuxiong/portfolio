// src/pages/Projects.js
import { useState } from 'react';
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  SimpleGrid,
  Text,
  useColorModeValue,
} from '@chakra-ui/react';
import ProjectCard from '../components/ProjectCard';
import projects, { projectCategories } from '../data/projects';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const textColor = useColorModeValue('minimal.text.light', 'minimal.text.dark');
  const mutedColor = useColorModeValue('minimal.secondary.light', 'minimal.secondary.dark');
  const surfaceBg = useColorModeValue('minimal.surface.light', 'minimal.surface.dark');
  const subtleBg = useColorModeValue('minimal.subtle.light', 'minimal.subtle.dark');
  const borderColor = useColorModeValue('minimal.border.light', 'minimal.border.dark');
  const highlightColor = useColorModeValue('#0F766E', '#34D399');
  const activeBg = useColorModeValue('#0F172A', '#F8FAFC');
  const activeColor = useColorModeValue('#FFFFFF', '#09090B');
  const dotOpacity = useColorModeValue(0.05, 0.07);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const getCount = (category) =>
    category === 'All'
      ? projects.length
      : projects.filter((project) => project.category === category).length;

  return (
    <Box minH="100vh" position="relative" overflowX="clip">
      <Box
        position="absolute"
        inset={0}
        opacity={dotOpacity}
        backgroundImage="radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)"
        backgroundSize="32px 32px"
        pointerEvents="none"
      />

      <Container
        maxW="1120px"
        px={{ base: 5, md: 8 }}
        pt={{ base: '104px', md: '136px' }}
        pb={{ base: 16, md: 24 }}
        position="relative"
      >
        <Box maxW="760px" mb={{ base: 8, md: 10 }}>
          <Text
            fontFamily="mono"
            fontSize="xs"
            fontWeight="600"
            letterSpacing="0.08em"
            textTransform="uppercase"
            color={highlightColor}
            mb={3}
          >
            Selected work
          </Text>
          <Heading
            as="h1"
            fontSize={{ base: '3xl', sm: '4xl', md: '5xl' }}
            lineHeight="1.05"
            letterSpacing="-0.045em"
            color={textColor}
            mb={5}
          >
            Projects built around real engineering problems.
          </Heading>
          <Text color={mutedColor} fontSize={{ base: 'md', md: 'lg' }} lineHeight="1.75">
            Full-stack platforms, reproducible RAG evaluation tools, shipped mobile infrastructure,
            and data research pipelines. Public repositories link directly to their GitHub READMEs
            for deeper technical documentation; private repositories are clearly marked and
            available on request.
          </Text>
        </Box>

        {/* Category Filter Pills */}
        <Flex
          borderTop="1px solid"
          borderColor={borderColor}
          pt={{ base: 6, md: 8 }}
          mb={{ base: 7, md: 9 }}
          justify="space-between"
          align={{ base: 'flex-start', md: 'center' }}
          direction={{ base: 'column', md: 'row' }}
          gap={4}
        >
          <HStack spacing={2} flexWrap="wrap" role="group" aria-label="Filter projects by category">
            {projectCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <Button
                  key={category}
                  size="sm"
                  px={4}
                  borderRadius="full"
                  fontWeight="600"
                  fontSize="xs"
                  bg={isSelected ? activeBg : surfaceBg}
                  color={isSelected ? activeColor : mutedColor}
                  border="1px solid"
                  borderColor={isSelected ? activeBg : borderColor}
                  transition="none"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  _hover={{
                    bg: isSelected ? activeBg : subtleBg,
                    color: isSelected ? activeColor : textColor,
                  }}
                >
                  {category} ({getCount(category)})
                </Button>
              );
            })}
          </HStack>

          <Text fontFamily="mono" fontSize="xs" color={mutedColor}>
            Showing {filteredProjects.length} of {projects.length} projects
          </Text>
        </Flex>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6} w="100%" alignItems="stretch">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default Projects;
