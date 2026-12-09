import { useState } from 'react';
import {
  Box,
  Button,
  Container,
  Heading,
  SimpleGrid,
  Text,
  VStack,
  useColorModeValue,
} from '@chakra-ui/react';

const questions = [
  {
    question: 'What did you build during your internship?',
    answer:
      'At Trusted Semiconductor Solutions (May–August 2025), I engineered and shipped full-stack desktop and web applications with Electron, React, TypeScript, and FastAPI that integrated local open-source LLM streaming via llama.cpp to generate editable LaTeX, SVG, and PDF outputs at zero per-token API cost. I also built internal RAG and graph-database Q&A systems over semiconductor datasheets and PDKs (86% retrieval accuracy, adopted by 30+ engineers), automated ingestion/chunking/semantic-tagging pipelines cutting manual workload by 70%, created a domain-adapted Liberty (.lib) parser, and fine-tuned/benchmarked LLaMA, Qwen, and Mixtral models via QLoRA.',
  },
  {
    question: 'What is the RAG Evaluation Platform?',
    answer:
      'It is my ICS 499 capstone project: a full-stack Python, PHP, MySQL, and Chroma experimentation platform for benchmarking chunking and retrieval strategies, comparing semantic search against MySQL FULLTEXT keyword search and lexical reranking. It implements 8 evaluation metrics (including required-fact coverage, token F1, ROUGE-L, semantic similarity, BERTScore, source accuracy, and refusal correctness) alongside structured Gemini judging, RAGAS evaluation, reproducible configuration snapshots, token/cost tracking, and human review.',
  },
  {
    question: 'What makes Northstar technically interesting?',
    answer:
      'Northstar combines a React and TypeScript interface with a FastAPI and SQLAlchemy backend (SQLite/PostgreSQL) and an SSRF-aware web crawler featuring DNS and private-network validation, redirect checks, robots.txt compliance, response-size limits, and crawl throttling. Its versioned traffic, AOV, and revenue estimators return low, central, and high planning ranges with confidence labels, documented assumptions, provenance, and explicit insufficient-data states.',
  },
  {
    question: 'What did you build with Supabase?',
    answer:
      'Around is a cross-platform mobile app I built with React Native, Expo, and TypeScript and shipped to 20+ users. I designed its Supabase backend using Auth, PostgreSQL/PostGIS, Row-Level Security (RLS), Realtime, and Storage for private availability sharing, circles, collaborative plans, time voting, and location-based coordination—including transactional database functions for circle lifecycle workflows and native calendar, contacts, and notification integrations.',
  },
  {
    question: 'What are you strongest at technically?',
    answer:
      'I am strongest at connecting frontend, backend, data, cloud, and AI components into practical applications. My stack spans Python, TypeScript/JavaScript, SQL, Java, C++, PHP, React, Electron, React Native, Next.js, Expo, FastAPI, Spring Boot, SQLAlchemy, AWS (Lambda, API Gateway, S3, DynamoDB, EC2, IAM, CloudFront), Docker, GitHub Actions, PostgreSQL/PostGIS, MySQL, SQLite, Supabase, RAG, Knowledge Graphs, llama.cpp, QLoRA, Chroma, and RAGAS.',
  },
  {
    question: 'What kind of role are you looking for?',
    answer:
      'I am seeking new-grad software engineering opportunities, particularly full-stack, backend, and AI software roles where I can build useful products and work across multiple parts of a system.',
  },
  {
    question: 'What is your education?',
    answer:
      "I graduated in August 2026 with a Bachelor of Science in Computer Science from Metropolitan State University (3.54 GPA), with core coursework in Data Structures and Algorithms, Operating Systems, Database Management, Computer Networks, Linear Algebra, Statistics, and Artificial Intelligence. I also earned an Associate of Science in Computer Science from Century College in May 2024 and made the Dean's List.",
  },
  {
    question: 'How can I contact you?',
    answer:
      'Email me at xiongandrew02@gmail.com or connect with me on LinkedIn at linkedin.com/in/xiongandrew02. My public code is available at github.com/andryuxiong, and feel free to reach out if you would like access to private repos like Around or Capitol Pulse.',
  },
];

function AskAndrew() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const panelBg = useColorModeValue('white', 'gray.900');
  const selectedBg = useColorModeValue('black', 'white');
  const selectedColor = useColorModeValue('white', 'black');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const mutedColor = useColorModeValue('gray.600', 'gray.300');
  const hoverBg = useColorModeValue('gray.100', 'gray.800');
  const selected = questions[selectedIndex];

  return (
    <Box minH="100vh" pt={{ base: '120px', md: '145px' }} pb={16} position="relative" overflow="hidden">
      <Box
        position="absolute"
        inset={0}
        opacity={useColorModeValue(0.055, 0.08)}
        backgroundImage="radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)"
        backgroundSize="34px 34px"
        pointerEvents="none"
      />
      <Container maxW="container.lg">
        <VStack spacing={{ base: 10, md: 12 }} align="stretch" position="relative">
          <Box maxW="720px">
            <Text
              color={mutedColor}
              fontSize="sm"
              fontWeight="600"
              letterSpacing="0.08em"
              textTransform="uppercase"
              mb={5}
            >
              About me
            </Text>
            <Heading
              as="h1"
              fontSize={{ base: '4xl', md: '6xl' }}
              lineHeight="1"
              letterSpacing="-0.06em"
              mb={6}
            >
              A few quick answers.
            </Heading>
            <Text color={mutedColor} maxW="650px" fontSize={{ base: 'md', md: 'lg' }} lineHeight="1.8">
              More context about my experience, projects, technical interests, education,
              and the kind of work I am looking for.
            </Text>
          </Box>

          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
            <VStack align="stretch" spacing={3}>
              {questions.map((item, index) => (
                <Box key={item.question}>
                  <Button
                    width="100%"
                    height="auto"
                    minH="52px"
                    py={3}
                    px={4}
                    justifyContent="flex-start"
                    textAlign="left"
                    whiteSpace="normal"
                    variant={selectedIndex === index ? 'solid' : 'outline'}
                    bg={selectedIndex === index ? selectedBg : 'transparent'}
                    color={selectedIndex === index ? selectedColor : 'inherit'}
                    borderColor={borderColor}
                    onClick={() => setSelectedIndex(index)}
                    aria-expanded={selectedIndex === index}
                    _hover={{
                      bg: selectedIndex === index ? selectedBg : hoverBg,
                    }}
                  >
                    {item.question}
                  </Button>

                  {selectedIndex === index && (
                    <Box
                      display={{ base: 'block', md: 'none' }}
                      bg={panelBg}
                      border="1px solid"
                      borderColor={borderColor}
                      borderRadius="xl"
                      p={5}
                      mt={3}
                      boxShadow="sm"
                    >
                      <Text lineHeight="1.8">{item.answer}</Text>
                    </Box>
                  )}
                </Box>
              ))}
            </VStack>

            <Box
              display={{ base: 'none', md: 'block' }}
              bg={panelBg}
              border="1px solid"
              borderColor={borderColor}
              borderRadius="2xl"
              p={{ base: 6, md: 8 }}
              boxShadow="lg"
              minH="300px"
            >
              <Text
                fontSize="xs"
                fontWeight="bold"
                letterSpacing="widest"
                textTransform="uppercase"
                color={mutedColor}
                mb={3}
              >
                Answer
              </Text>
              <Heading as="h2" size="lg" mb={5}>
                {selected.question}
              </Heading>
              <Text fontSize="lg" lineHeight="1.8">
                {selected.answer}
              </Text>
            </Box>
          </SimpleGrid>

          <Text fontSize="sm" textAlign="center" color={mutedColor}>
            Based on my current résumé and project work.
          </Text>
        </VStack>
      </Container>
    </Box>
  );
}

export default AskAndrew;
