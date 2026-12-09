import {
  Badge,
  Box,
  Flex,
  Heading,
  HStack,
  Icon,
  Image,
  Link,
  ListItem,
  Tag,
  TagLabel,
  Text,
  UnorderedList,
  useColorModeValue,
  VStack,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { FaArrowUpRightFromSquare, FaGithub, FaLock } from 'react-icons/fa6';
import { FiArrowRight } from 'react-icons/fi';

const PipelinePreview = ({ steps = [], title }) => (
  <Flex
    h="100%"
    w="100%"
    direction="column"
    justify="space-between"
    p={5}
    bgGradient="linear(to-br, #0F172A, #182234)"
    color="white"
    position="relative"
    overflow="hidden"
  >
    <Box
      position="absolute"
      inset={0}
      opacity={0.14}
      backgroundImage="radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)"
      backgroundSize="18px 18px"
      pointerEvents="none"
    />
    <Flex justify="space-between" align="center" position="relative" zIndex={1}>
      <Text fontFamily="mono" fontSize="11px" letterSpacing="0.08em" color="emerald.300" textTransform="uppercase">
        Local Research Pipeline
      </Text>
      <Text fontFamily="mono" fontSize="11px" color="whiteAlpha.700">
        {title}
      </Text>
    </Flex>

    <Flex
      wrap="wrap"
      gap={2}
      align="center"
      position="relative"
      zIndex={1}
      my="auto"
      py={2}
    >
      {steps.map((step, index) => (
        <HStack key={step} spacing={2}>
          <Box
            px={2.5}
            py={1.5}
            borderRadius="md"
            bg="whiteAlpha.120"
            border="1px solid"
            borderColor="whiteAlpha.200"
          >
            <Text fontFamily="mono" fontSize="11px" fontWeight="500" color="white">
              {step}
            </Text>
          </Box>
          {index < steps.length - 1 && (
            <Icon as={FiArrowRight} boxSize={3} color="whiteAlpha.500" aria-hidden="true" />
          )}
        </HStack>
      ))}
    </Flex>

    <Text fontFamily="mono" fontSize="11px" color="whiteAlpha.600" position="relative" zIndex={1}>
      SPY benchmark · drawdown · webhook alerts
    </Text>
  </Flex>
);

const ProjectCard = ({
  title,
  context,
  description,
  highlights = [],
  github,
  demo,
  visibility = 'public',
  accessNote,
  image,
  imageFit = 'cover',
  imagePosition = 'center',
  mediaSurface,
  mediaTag,
  previewStyle,
  previewSteps = [],
  techStack = [],
  date = '2026',
}) => {
  const isPrivate = visibility === 'private';

  const cardBg = useColorModeValue('minimal.surface.light', 'minimal.surface.dark');
  const textColor = useColorModeValue('minimal.secondary.light', 'minimal.secondary.dark');
  const headingColor = useColorModeValue('minimal.text.light', 'minimal.text.dark');
  const borderColor = useColorModeValue('minimal.border.light', 'minimal.border.dark');
  const hoverBorderColor = useColorModeValue('rgba(15, 23, 42, 0.26)', 'rgba(255, 255, 255, 0.24)');
  const defaultMediaBg = useColorModeValue('minimal.subtle.light', 'minimal.subtle.dark');
  const tagBg = useColorModeValue('minimal.subtle.light', 'minimal.subtle.dark');
  const tagColor = useColorModeValue('#334155', '#CBD5E1');
  const buttonBg = useColorModeValue('#0F172A', '#F8FAFC');
  const buttonColor = useColorModeValue('#FFFFFF', '#09090B');
  const buttonHoverBg = useColorModeValue('#1E293B', '#E2E8F0');
  const ghostHoverBg = useColorModeValue('rgba(15, 23, 42, 0.06)', 'rgba(255, 255, 255, 0.08)');
  const privateBadgeBg = useColorModeValue('rgba(180, 83, 9, 0.10)', 'rgba(251, 191, 36, 0.14)');
  const privateBadgeColor = useColorModeValue('#92400E', '#FCD34D');
  const publicBadgeBg = useColorModeValue('rgba(15, 118, 110, 0.10)', 'rgba(52, 211, 153, 0.12)');
  const publicBadgeColor = useColorModeValue('#0F766E', '#34D399');

  return (
    <Flex
      direction="column"
      bg={cardBg}
      border="1px solid"
      borderColor={borderColor}
      borderRadius="2xl"
      boxShadow={useColorModeValue(
        '0 10px 30px rgba(15, 23, 42, 0.05)',
        '0 14px 36px rgba(0, 0, 0, 0.32)'
      )}
      w="100%"
      h="100%"
      overflow="hidden"
      transition="transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease"
      _hover={{
        transform: 'translateY(-4px)',
        borderColor: hoverBorderColor,
        boxShadow: useColorModeValue(
          '0 18px 42px rgba(15, 23, 42, 0.09)',
          '0 20px 44px rgba(0, 0, 0, 0.45)'
        ),
      }}
    >
      {/* Visual Preview */}
      <Box
        h="196px"
        bg={mediaSurface || defaultMediaBg}
        borderBottom="1px solid"
        borderColor={borderColor}
        overflow="hidden"
        position="relative"
        flexShrink={0}
      >
        {image ? (
          <Image
            src={image}
            alt={`${title} preview`}
            w="100%"
            h="100%"
            objectFit={imageFit}
            objectPosition={imagePosition}
            p={imageFit === 'contain' ? 6 : 0}
            transition="transform 0.35s ease"
            _hover={{ transform: imageFit === 'cover' ? 'scale(1.02)' : 'scale(1.03)' }}
          />
        ) : previewStyle === 'pipeline' ? (
          <PipelinePreview steps={previewSteps} title={title} />
        ) : (
          <Flex
            h="100%"
            align="center"
            justify="center"
            bgGradient="linear(to-br, #0F172A, #1E293B)"
            color="white"
          >
            <Text fontSize="4xl" fontWeight="800" letterSpacing="tight">
              {title
                .split(' ')
                .slice(0, 2)
                .map((word) => word[0])
                .join('')}
            </Text>
          </Flex>
        )}

        {mediaTag && (
          <Badge
            position="absolute"
            bottom={3}
            left={3}
            bg="rgba(9, 9, 11, 0.72)"
            color="white"
            backdropFilter="blur(6px)"
            fontFamily="mono"
            fontSize="10px"
            fontWeight="500"
            px={2.5}
            py={1}
            borderRadius="full"
            textTransform="none"
          >
            {mediaTag}
          </Badge>
        )}
      </Box>

      {/* Card Body */}
      <Flex direction="column" flex="1" p={{ base: 5, md: 6 }}>
        <VStack align="stretch" spacing={3.5} flex="1">
          <Flex justify="space-between" align="center" gap={2} flexWrap="wrap">
            <Text
              fontFamily="mono"
              color={textColor}
              fontSize="xs"
              fontWeight="500"
              letterSpacing="0.02em"
            >
              {context} · {date}
            </Text>

            <HStack
              spacing={1}
              px={2.5}
              py={0.5}
              borderRadius="full"
              bg={isPrivate ? privateBadgeBg : publicBadgeBg}
              color={isPrivate ? privateBadgeColor : publicBadgeColor}
              fontSize="11px"
              fontWeight="600"
            >
              {isPrivate && <Icon as={FaLock} boxSize={2.5} />}
              <Text as="span">{isPrivate ? 'Private repo' : 'Public repo'}</Text>
            </HStack>
          </Flex>

          <Heading as="h3" fontSize="xl" lineHeight="1.25" letterSpacing="-0.025em" color={headingColor}>
            {title}
          </Heading>

          <Text color={textColor} fontSize="sm" lineHeight="1.65">
            {description}
          </Text>

          {highlights.length > 0 && (
            <UnorderedList spacing={1.5} pl={4} color={textColor} fontSize="xs" lineHeight="1.6">
              {highlights.map((highlight) => (
                <ListItem key={highlight}>{highlight}</ListItem>
              ))}
            </UnorderedList>
          )}

          <Flex wrap="wrap" gap={1.5} pt={1}>
            {techStack.map((tech) => (
              <Tag
                key={tech}
                size="sm"
                borderRadius="md"
                bg={tagBg}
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

          {isPrivate && (
            <Text fontSize="11px" color={textColor} pt={1}>
              {accessNote || 'Private GitHub repository — requires access.'}
            </Text>
          )}
        </VStack>

        {/* Pinned Footer Actions */}
        {(github || demo) && (
          <Box mt={5} pt={4} borderTop="1px solid" borderColor={borderColor}>
            <Flex align="center" justify="space-between" gap={2} flexWrap="wrap">
              <HStack spacing={2.5} flexWrap="wrap">
                {github && !isPrivate && (
                  <Link
                    href={github}
                    isExternal
                    _hover={{ textDecoration: 'none' }}
                    aria-label={`View ${title} source and README on GitHub`}
                  >
                    <HStack
                      bg={buttonBg}
                      color={buttonColor}
                      px={3.5}
                      py={2}
                      borderRadius="full"
                      spacing={2}
                      transition="background-color 0.18s ease"
                      _hover={{ bg: buttonHoverBg }}
                    >
                      <Icon as={FaGithub} boxSize={3.5} />
                      <Text fontSize="xs" fontWeight="600">
                        GitHub & README
                      </Text>
                    </HStack>
                  </Link>
                )}

                {github && isPrivate && (
                  <>
                    <Link
                      href={github}
                      isExternal
                      title={accessNote || 'Private repository — GitHub access required'}
                      aria-label={`${title} private GitHub repository (access required)`}
                      _hover={{ textDecoration: 'none' }}
                    >
                      <HStack
                        border="1px solid"
                        borderColor={borderColor}
                        color={headingColor}
                        px={3.5}
                        py={2}
                        borderRadius="full"
                        spacing={2}
                        transition="background-color 0.18s ease"
                        _hover={{ bg: ghostHoverBg }}
                      >
                        <Icon as={FaLock} boxSize={3} />
                        <Text fontSize="xs" fontWeight="600">
                          Source (Private)
                        </Text>
                      </HStack>
                    </Link>

                    <Link
                      as={RouterLink}
                      to="/#contact"
                      px={3}
                      py={2}
                      borderRadius="full"
                      fontSize="xs"
                      fontWeight="600"
                      color={textColor}
                      _hover={{ textDecoration: 'none', bg: ghostHoverBg, color: headingColor }}
                    >
                      Request access →
                    </Link>
                  </>
                )}

                {demo && (
                  <Link
                    href={demo}
                    isExternal
                    _hover={{ textDecoration: 'none' }}
                    aria-label={`Open ${title} live demo`}
                  >
                    <HStack
                      border="1px solid"
                      borderColor={borderColor}
                      color={headingColor}
                      px={3.5}
                      py={2}
                      borderRadius="full"
                      spacing={1.5}
                      transition="background-color 0.18s ease"
                      _hover={{ bg: ghostHoverBg }}
                    >
                      <Text fontSize="xs" fontWeight="600">
                        Live demo
                      </Text>
                      <Icon as={FaArrowUpRightFromSquare} boxSize={2.5} />
                    </HStack>
                  </Link>
                )}
              </HStack>
            </Flex>
          </Box>
        )}
      </Flex>
    </Flex>
  );
};

export default ProjectCard;
