// src/components/ThemeToggle.js
import { IconButton, useColorMode, useColorModeValue } from '@chakra-ui/react';
import { MoonIcon, SunIcon } from '@chakra-ui/icons';

const ThemeToggle = (props) => {
  const { colorMode, toggleColorMode } = useColorMode();
  const hoverBg = useColorModeValue('rgba(15, 23, 42, 0.07)', 'rgba(255, 255, 255, 0.10)');
  const borderColor = useColorModeValue('minimal.border.light', 'minimal.border.dark');

  return (
    <IconButton
      onClick={toggleColorMode}
      icon={colorMode === 'light' ? <MoonIcon boxSize={3.5} /> : <SunIcon boxSize={3.5} />}
      borderRadius="full"
      size="sm"
      w="36px"
      h="36px"
      minW="36px"
      variant="ghost"
      border="1px solid"
      borderColor={borderColor}
      aria-label="Toggle theme"
      title={colorMode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      color="inherit"
      transition="all 0.2s ease"
      _hover={{
        bg: hoverBg,
        transform: 'translateY(-1px)',
      }}
      {...props}
    />
  );
};

export default ThemeToggle;
