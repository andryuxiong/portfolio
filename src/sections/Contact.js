import { useRef, useState } from 'react';
import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Container,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Icon,
  Input,
  Link,
  SimpleGrid,
  Text,
  Textarea,
  useColorModeValue,
  VStack,
} from '@chakra-ui/react';
import emailjs from '@emailjs/browser';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowUpRight, FiFileText } from 'react-icons/fi';
import { PROFILE } from '../data/profile';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const pending = useRef(false);
  const form = useRef();

  const surfaceBg = useColorModeValue('minimal.surface.light', 'minimal.surface.dark');
  const subtleBg = useColorModeValue('minimal.subtle.light', 'minimal.subtle.dark');
  const borderColor = useColorModeValue('minimal.border.light', 'minimal.border.dark');
  const headingColor = useColorModeValue('minimal.text.light', 'minimal.text.dark');
  const mutedColor = useColorModeValue('minimal.secondary.light', 'minimal.secondary.dark');
  const highlightColor = useColorModeValue('#0F766E', '#34D399');
  const buttonBg = useColorModeValue('#0F172A', '#F8FAFC');
  const buttonColor = useColorModeValue('#FFFFFF', '#09090B');
  const buttonHoverBg = useColorModeValue('#1E293B', '#E2E8F0');
  const inputBg = useColorModeValue('#FFFFFF', '#0D0D10');
  const focusBorder = useColorModeValue('#0F172A', '#F8FAFC');
  const cardShadow = useColorModeValue(
    '0 12px 34px rgba(15, 23, 42, 0.06)',
    '0 16px 40px rgba(0, 0, 0, 0.35)'
  );

  const sendEmail = async (e) => {
    e.preventDefault();
    if (pending.current) return;
    pending.current = true;
    setSending(true);
    setError('');
    try {
      await emailjs.sendForm(
        'service_vtzacfh',
        'template_ljpel2d',
        form.current,
        'Dd82qJjPiZs5G-suX'
      );
      form.current.reset();
      setSubmitted(true);
    } catch {
      setError(
        `Your message could not be sent. Your text is saved here—please try again or email ${PROFILE.email}.`
      );
    } finally {
      pending.current = false;
      setSending(false);
    }
  };

  return (
    <Box
      as="section"
      id="contact"
      tabIndex={-1}
      scrollMarginTop="96px"
      py={{ base: 14, md: 20 }}
      bg="transparent"
    >
      <Container maxW="1120px" px={{ base: 5, md: 8 }}>
        <SimpleGrid columns={{ base: 1, lg: 12 }} spacing={{ base: 8, lg: 10 }} alignItems="start">
          {/* Left column: Direct recruiter info & links */}
          <VStack align="start" spacing={5} gridColumn={{ lg: 'span 5' }}>
            <Text
              fontFamily="mono"
              fontSize="xs"
              fontWeight="600"
              letterSpacing="0.08em"
              textTransform="uppercase"
              color={highlightColor}
            >
              Contact
            </Text>

            <Heading
              as="h2"
              fontSize={{ base: '3xl', md: '4xl' }}
              lineHeight="1.1"
              letterSpacing="-0.04em"
              color={headingColor}
            >
              Let&apos;s build something together.
            </Heading>

            <Text fontSize="md" lineHeight="1.75" color={mutedColor}>
              I&apos;m open to new-grad software engineering, full-stack, backend, and applied-AI
              roles. Reach out about open positions, private repository access (Around or Capitol
              Pulse), or technical collaborations.
            </Text>

            <VStack align="stretch" spacing={2.5} w="100%" pt={2}>
              <Link
                href={PROFILE.emailHref}
                p={3.5}
                borderRadius="xl"
                bg={surfaceBg}
                border="1px solid"
                borderColor={borderColor}
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                _hover={{ textDecoration: 'none', bg: subtleBg }}
                transition="background-color 0.18s ease"
              >
                <HStack spacing={3}>
                  <Icon as={FaEnvelope} color={highlightColor} />
                  <Text fontSize="sm" fontWeight="500" color={headingColor}>
                    {PROFILE.email}
                  </Text>
                </HStack>
                <Icon as={FiArrowUpRight} color={mutedColor} />
              </Link>

              <Link
                href={PROFILE.linkedinUrl}
                isExternal
                p={3.5}
                borderRadius="xl"
                bg={surfaceBg}
                border="1px solid"
                borderColor={borderColor}
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                _hover={{ textDecoration: 'none', bg: subtleBg }}
                transition="background-color 0.18s ease"
              >
                <HStack spacing={3}>
                  <Icon as={FaLinkedin} color={highlightColor} />
                  <Text fontSize="sm" fontWeight="500" color={headingColor}>
                    {PROFILE.linkedinDisplay}
                  </Text>
                </HStack>
                <Icon as={FiArrowUpRight} color={mutedColor} />
              </Link>

              <Link
                href={PROFILE.githubUrl}
                isExternal
                p={3.5}
                borderRadius="xl"
                bg={surfaceBg}
                border="1px solid"
                borderColor={borderColor}
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                _hover={{ textDecoration: 'none', bg: subtleBg }}
                transition="background-color 0.18s ease"
              >
                <HStack spacing={3}>
                  <Icon as={FaGithub} color={highlightColor} />
                  <Text fontSize="sm" fontWeight="500" color={headingColor}>
                    {PROFILE.githubDisplay}
                  </Text>
                </HStack>
                <Icon as={FiArrowUpRight} color={mutedColor} />
              </Link>

              <Link
                href={PROFILE.resumeUrl}
                isExternal
                p={3.5}
                borderRadius="xl"
                bg={surfaceBg}
                border="1px solid"
                borderColor={borderColor}
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                _hover={{ textDecoration: 'none', bg: subtleBg }}
                transition="background-color 0.18s ease"
              >
                <HStack spacing={3}>
                  <Icon as={FiFileText} color={highlightColor} />
                  <Text fontSize="sm" fontWeight="500" color={headingColor}>
                    View Resume (Google Drive)
                  </Text>
                </HStack>
                <Icon as={FiArrowUpRight} color={mutedColor} />
              </Link>
            </VStack>
          </VStack>

          {/* Right column: Contact Form */}
          <Box
            gridColumn={{ lg: 'span 7' }}
            bg={surfaceBg}
            borderRadius="2xl"
            boxShadow={cardShadow}
            border="1px solid"
            borderColor={borderColor}
            p={{ base: 6, md: 8 }}
          >
            {submitted ? (
              <VStack align="start" spacing={4}>
                <Alert status="success" borderRadius="xl">
                  <AlertIcon />
                  Thank you for reaching out! I appreciate your message and will get back to you as
                  soon as I can.
                </Alert>
                <Button
                  size="sm"
                  variant="outline"
                  borderColor={borderColor}
                  onClick={() => setSubmitted(false)}
                >
                  Send another message
                </Button>
              </VStack>
            ) : (
              <form ref={form} style={{ width: '100%' }} onSubmit={sendEmail} aria-busy={sending}>
                <VStack spacing={4} align="stretch">
                  {error && (
                    <Alert status="error" role="alert" borderRadius="xl">
                      <AlertIcon />
                      {error}
                    </Alert>
                  )}

                  <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={4}>
                    <FormControl isRequired>
                      <FormLabel fontSize="sm" fontWeight="600" color={headingColor}>
                        Name
                      </FormLabel>
                      <Input
                        name="name"
                        placeholder="Your name"
                        bg={inputBg}
                        borderColor={borderColor}
                        borderRadius="xl"
                        _focusVisible={{ borderColor: focusBorder, boxShadow: 'none' }}
                      />
                    </FormControl>

                    <FormControl isRequired>
                      <FormLabel fontSize="sm" fontWeight="600" color={headingColor}>
                        Email
                      </FormLabel>
                      <Input
                        type="email"
                        name="email"
                        placeholder="you@company.com"
                        bg={inputBg}
                        borderColor={borderColor}
                        borderRadius="xl"
                        _focusVisible={{ borderColor: focusBorder, boxShadow: 'none' }}
                      />
                    </FormControl>
                  </SimpleGrid>

                  <FormControl isRequired>
                    <FormLabel fontSize="sm" fontWeight="600" color={headingColor}>
                      Message
                    </FormLabel>
                    <Textarea
                      name="message"
                      placeholder="Tell me about the role, team, or project you'd like to discuss..."
                      rows={5}
                      bg={inputBg}
                      borderColor={borderColor}
                      borderRadius="xl"
                      _focusVisible={{ borderColor: focusBorder, boxShadow: 'none' }}
                    />
                  </FormControl>

                  <Button
                    type="submit"
                    size="lg"
                    isLoading={sending}
                    loadingText="Sending"
                    bg={buttonBg}
                    color={buttonColor}
                    borderRadius="full"
                    fontWeight="600"
                    fontSize="sm"
                    mt={1}
                    _hover={{ bg: buttonHoverBg }}
                  >
                    Let&apos;s Connect!
                  </Button>
                </VStack>
              </form>
            )}
          </Box>
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default Contact;
