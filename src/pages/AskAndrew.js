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
  VStack,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiFileText } from 'react-icons/fi';
import { PROFILE } from '../data/profile';

const questions = [
  {
    question: 'What did you build during your internship?',
    answer:
      'As an AI Software Engineer Intern at Trusted Semiconductor Solutions (May–August 2025), I engineered and shipped full-stack desktop and web apps with Electron, React, TypeScript, and FastAPI that streamed local LLMs via llama.cpp to produce editable LaTeX, SVG, and PDF outputs at zero per-token API cost. I also built internal RAG and graph-database Q&A workflows over semiconductor datasheets and PDKs (86% retrieval accuracy, adopted by 30+ engineers), automated ingestion/chunking/semantic-tagging pipelines that cut manual prep by 70%, created a domain-adapted Liberty (.lib) parser, and fine-tuned/benchmarked LLaMA, Qwen, and Mixtral models via QLoRA.',
  },
  {
    question: 'What is the RAG Evaluation Platform?',
    answer:
      'It is my ICS 499 capstone project: a full-stack Python, PHP, MySQL, and Chroma experimentation platform built to benchmark chunking and retrieval strategies, comparing semantic search against MySQL FULLTEXT keyword search, lexical reranking, and hybrid RRF. It implements 8 automated metrics (including required-fact coverage, token F1, ROUGE-L, semantic similarity, BERTScore, source accuracy, and refusal correctness) alongside structured Gemini judging, RAGAS evaluation, reproducible config snapshots, token/cost tracking, and human review.',
  },
  {
    question: 'What makes Northstar technically interesting?',
    answer:
      'Northstar combines a React and TypeScript frontend with a FastAPI and SQLAlchemy backend (SQLite/PostgreSQL) to turn public store and product observations into historical snapshots, alerts, and investigation workflows. I implemented an SSRF-aware web crawler with DNS and private-network validation, redirect checks, robots.txt compliance, response-size limits, and throttling, plus versioned traffic, AOV, and revenue estimators that output low/central/high planning ranges with confidence labels, documented assumptions, provenance, and explicit insufficient-data states.',
  },
  {
    question: 'What did you build with Supabase?',
    answer:
      'Around is a cross-platform mobile social availability app I built with React Native, Expo, and TypeScript and shipped to 20+ users. I designed its Supabase backend using Auth, PostgreSQL/PostGIS, Row-Level Security (RLS), Realtime, and Storage for private availability sharing, friend circles, collaborative plans, time voting, and location-based coordination—alongside transactional database functions for circle lifecycle workflows and native calendar, contacts, and notification integrations.',
  },
  {
    question: 'What are you strongest at technically?',
    answer:
      'I am strongest at owning systems end to end across frontend, backend, data modeling, and applied AI. My stack centers on Python, TypeScript, React, Electron, React Native, FastAPI, SQLAlchemy, PostgreSQL/PostGIS, MySQL, SQLite, Supabase, Docker, GitHub Actions, and AWS (Lambda, API Gateway, S3, DynamoDB, EC2, IAM, CloudFront), with hands-on depth in RAG, knowledge graphs, local LLM inference (llama.cpp), QLoRA fine-tuning, and rigorous evaluation.',
  },
  {
    question: 'What kind of role are you looking for?',
    answer:
      'I am seeking new-grad software engineering roles—especially full-stack, backend, and applied-AI engineering positions where I can ship reliable software across the stack and solve real user or data-engineering problems.',
  },
  {
    question: 'What is your education?',
    answer:
      "I graduated in August 2026 with a Bachelor of Science in Computer Science from Metropolitan State University (3.54 GPA), with core coursework in Data Structures and Algorithms, Operating Systems, Database Management, Computer Networks, Linear Algebra, Statistics, and Artificial Intelligence. Before that, I earned an Associate of Science in Computer Science from Century College in May 2024 and made the Dean's List.",
  },
  {
    question: 'How can I contact you?',
    answer: `Email me at ${PROFILE.email}, connect on LinkedIn at ${PROFILE.linkedinDisplay}, or use the contact form on the homepage. You can browse my public repositories at ${PROFILE.githubDisplay}, and reach out if you would like access to private repos like Around or Capitol Pulse.`,
  },
];

function AskAndrew() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const surfaceBg = useColorModeValue('minimal.surface.light', 'minimal.surface.dark');
  const subtleBg = useColorModeValue('minimal.subtle.light', 'minimal.subtle.dark');
  const selectedBg = useColorModeValue('#0F172A', '#F8FAFC');
  const selectedColor = useColorModeValue('#FFFFFF', '#09090B');
  const textColor = useColorModeValue('minimal.text.light', 'minimal.text.dark');
  const borderColor = useColorModeValue('minimal.border.light', 'minimal.border.dark');
  const mutedColor = useColorModeValue('minimal.secondary.light', 'minimal.secondary.dark');
  const highlightColor = useColorModeValue('#0F766E', '#34D399');
  const dotOpacity = useColorModeValue(0.05, 0.07);
  const cardShadow = useColorModeValue(
    '0 12px 34px rgba(15, 23, 42, 0.06)',
    '0 16px 40px rgba(0, 0, 0, 0.35)'
  );
  const selected = questions[selectedIndex];

  return (
    <Box minH="100vh" pt={{ base: '104px', md: '136px' }} pb={20} position="relative" overflowX="clip">
      <Box
        position="absolute"
        inset={0}
        opacity={dotOpacity}
        backgroundImage="radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)"
        backgroundSize="32px 32px"
        pointerEvents="none"
      />
      <Container maxW="1120px" px={{ base: 5, md: 8 }} position="relative">
        <VStack spacing={{ base: 8, md: 10 }} align="stretch">
          <Box maxW="720px">
            <Text
              fontFamily="mono"
              color={highlightColor}
              fontSize="xs"
              fontWeight="600"
              letterSpacing="0.08em"
              textTransform="uppercase"
              mb={3}
            >
              About &amp; Ask Andrew
            </Text>
            <Heading
              as="h1"
              fontSize={{ base: '3xl', sm: '4xl', md: '5xl' }}
              lineHeight="1.05"
              letterSpacing="-0.045em"
              color={textColor}
              mb={4}
            >
              A few quick answers.
            </Heading>
            <Text color={mutedColor} maxW="640px" fontSize={{ base: 'md', md: 'lg' }} lineHeight="1.75">
              Curated answers based on my current résumé and verified project work—covering my
              internship, flagship systems, technical strengths, education, and target roles.
            </Text>
          </Box>

          <SimpleGrid columns={{ base: 1, lg: 12 }} spacing={6} alignItems="start">
            <VStack align="stretch" spacing={2.5} gridColumn={{ lg: 'span 5' }}>
              {questions.map((item, index) => {
                const isActive = selectedIndex === index;
                return (
                  <Box key={item.question}>
                    <Button
                      width="100%"
                      height="auto"
                      minH="52px"
                      py={3.5}
                      px={4}
                      borderRadius="xl"
                      justifyContent="flex-start"
                      textAlign="left"
                      whiteSpace="normal"
                      fontSize="sm"
                      fontWeight={isActive ? '600' : '500'}
                      bg={isActive ? selectedBg : surfaceBg}
                      color={isActive ? selectedColor : textColor}
                      border="1px solid"
                      borderColor={isActive ? selectedBg : borderColor}
                      transition="none"
                      onClick={() => setSelectedIndex(index)}
                      aria-expanded={isActive}
                      _hover={{
                        bg: isActive ? selectedBg : subtleBg,
                      }}
                    >
                      {item.question}
                    </Button>

                    {isActive && (
                      <Box
                        display={{ base: 'block', lg: 'none' }}
                        bg={surfaceBg}
                        border="1px solid"
                        borderColor={borderColor}
                        borderRadius="xl"
                        p={5}
                        mt={2.5}
                        boxShadow={cardShadow}
                      >
                        <Text fontSize="sm" lineHeight="1.8" color={mutedColor}>
                          {item.answer}
                        </Text>
                      </Box>
                    )}
                  </Box>
                );
              })}
            </VStack>

            <Box
              display={{ base: 'none', lg: 'block' }}
              gridColumn={{ lg: 'span 7' }}
              bg={surfaceBg}
              border="1px solid"
              borderColor={borderColor}
              borderRadius="2xl"
              p={8}
              boxShadow={cardShadow}
              minH="340px"
              position="sticky"
              top="96px"
            >
              <Text
                fontFamily="mono"
                fontSize="xs"
                fontWeight="600"
                letterSpacing="0.08em"
                textTransform="uppercase"
                color={highlightColor}
                mb={3}
              >
                Answer · {String(selectedIndex + 1).padStart(2, '0')} / {String(questions.length).padStart(2, '0')}
              </Text>
              <Heading as="h2" fontSize="2xl" letterSpacing="-0.03em" color={textColor} mb={5}>
                {selected.question}
              </Heading>
              <Text fontSize="md" lineHeight="1.85" color={mutedColor}>
                {selected.answer}
              </Text>
            </Box>
          </SimpleGrid>

          {/* Bottom Recruiter Quick Actions */}
          <Flex
            mt={4}
            p={{ base: 5, md: 6 }}
            bg={surfaceBg}
            border="1px solid"
            borderColor={borderColor}
            borderRadius="2xl"
            direction={{ base: 'column', md: 'row' }}
            justify="space-between"
            align={{ base: 'flex-start', md: 'center' }}
            gap={4}
          >
            <Box>
              <Text fontWeight="600" fontSize="md" color={textColor}>
                Want to explore the work directly?
              </Text>
              <Text fontSize="sm" color={mutedColor}>
                Browse all six projects, open my résumé, or send a note directly.
              </Text>
            </Box>

            <HStack spacing={3} flexWrap="wrap">
              <Button
                as={RouterLink}
                to="/projects"
                size="sm"
                px={4}
                borderRadius="full"
                bg={selectedBg}
                color={selectedColor}
                rightIcon={<FiArrowRight />}
                _hover={{ opacity: 0.9 }}
              >
                View Projects
              </Button>
              <Button
                as="a"
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                px={4}
                borderRadius="full"
                variant="outline"
                borderColor={borderColor}
                leftIcon={<FiFileText />}
                rightIcon={<FiArrowUpRight />}
              >
                Resume
              </Button>
              <Button
                as={RouterLink}
                to="/#contact"
                size="sm"
                px={4}
                borderRadius="full"
                variant="ghost"
              >
                Get in Touch
              </Button>
            </HStack>
          </Flex>
        </VStack>
      </Container>
    </Box>
  );
}

export default AskAndrew;
