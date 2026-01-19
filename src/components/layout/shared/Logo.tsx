'use client';

import useVerticalNav from '@menu/hooks/useVerticalNav';
import Image from 'next/image';

import type { CSSProperties } from 'react';
import { useEffect, useRef } from 'react';

// Third-party Imports
import styled from '@emotion/styled';

// Type Imports
import type { VerticalNavContextProps } from '@menu/contexts/verticalNavContext';

// Config Imports
import themeConfig from '@configs/themeConfig';

// Hook Imports
import { useSettings } from '@core/hooks/useSettings';
import { useColorScheme } from '@mui/material';

type LogoTextProps = {
  isHovered?: VerticalNavContextProps['isHovered'];
  isCollapsed?: VerticalNavContextProps['isCollapsed'];
  transitionDuration?: VerticalNavContextProps['transitionDuration'];
  isBreakpointReached?: VerticalNavContextProps['isBreakpointReached'];
  color?: CSSProperties['color'];
};

const LogoText = styled.span<LogoTextProps>`
  color: ${({ color }) => color ?? 'var(--mui-palette-text-primary)'};
  font-size: 1.375rem;
  line-height: 1.09091;
  font-weight: 700;
  letter-spacing: 0.25px;
  transition: ${({ transitionDuration }) =>
    `margin-inline-start ${transitionDuration}ms ease-in-out, opacity ${transitionDuration}ms ease-in-out`};

  ${({ isHovered, isCollapsed, isBreakpointReached }) =>
    !isBreakpointReached && isCollapsed && !isHovered
      ? 'opacity: 0; margin-inline-start: 0;'
      : 'opacity: 1; margin-inline-start: 12px;'}
`;

const Logo = ({ color }: { color?: CSSProperties['color'] }) => {
  // Refs
  const logoTextRef = useRef<HTMLSpanElement>(null);

  // Hooks
  const { isHovered, transitionDuration, isBreakpointReached } = useVerticalNav();
  const { settings } = useSettings();
  const { mode: systemMode } = useColorScheme()

  // Vars
  const { layout } = settings;

  useEffect(() => {
    if (layout !== 'collapsed') {
      return;
    }

    if (logoTextRef && logoTextRef.current) {
      if (!isBreakpointReached && layout === 'collapsed' && !isHovered) {
        logoTextRef.current?.classList.add('hidden');
      } else {
        logoTextRef.current.classList.remove('hidden');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHovered, layout, isBreakpointReached]);

  return (
    <div className='flex items-center'>
      <div className='w-28 h-14 relative shrink-0'>
        <Image
          className='static'
          fill
          src={systemMode === 'light' ?
            '/images/logos/createabutton_without_bg_dark.png' :
            '/images/logos/createabutton_without_bg_light.png'
          }
          priority
          alt='Create a button'
        />
      </div>
      <LogoText
        color={color}
        ref={logoTextRef}
        isHovered={isHovered}
        isCollapsed={layout === 'collapsed'}
        transitionDuration={transitionDuration}
        isBreakpointReached={isBreakpointReached}
      >
        {/* {themeConfig.templateName} */}
      </LogoText>
    </div>
  );
};

export default Logo;
