import styled, { css } from 'styled-components';
import { Link } from 'react-router-dom';
import { theme } from '../../styles/theme';
import { media } from '../../styles/media';

interface LayoutStyleProps {
  $isActive?: boolean;
  $fullWidth?: boolean;
}

export const LayoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: ${theme.colors.gray100};

  ${media.mobile(css`
    flex-direction: column;
  `)}
`;

export const Sidebar = styled.aside`
  width: 250px;
  background-color: ${theme.colors.white};
  box-shadow: ${theme.shadows.sm};
  padding: ${theme.spacing.lg} 0;
  position: fixed;
  height: 100vh;
  overflow-y: auto;
  z-index: 100;
  display: flex;
  flex-direction: column;

  ${media.tablet(css`
    width: 200px;
  `)}

  ${media.mobile(css`
    width: 100%;
    height: auto;
    position: relative;
    padding: ${theme.spacing.md} 0;
    box-shadow: none;
    border-bottom: 1px solid ${theme.colors.gray200};
  `)}
`;

export const Logo = styled.div`
  padding: 0 ${theme.spacing.lg} ${theme.spacing.xl};
  border-bottom: 1px solid ${theme.colors.gray200};
  margin-bottom: ${theme.spacing.lg};

  ${media.mobile(css`
    padding: 0 ${theme.spacing.md} ${theme.spacing.md};
    margin-bottom: ${theme.spacing.md};
    text-align: center;
  `)}
`;

export const LogoText = styled.h1`
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.primary};
  margin: 0;

  ${media.mobile(css`
    font-size: ${theme.typography.fontSize.lg};
  `)}
`;

export const Nav = styled.nav`
  padding: 0 ${theme.spacing.lg};
  flex: 1;

  ${media.mobile(css`
    padding: 0 ${theme.spacing.md};
    flex: none;
  `)}
`;

export const NavList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;

  ${media.mobile(css`
    display: flex;
    gap: ${theme.spacing.xs};
    overflow-x: auto;
    padding: ${theme.spacing.sm} 0;
    scrollbar-width: none;
    -ms-overflow-style: none;
    
    &::-webkit-scrollbar {
      display: none;
    }
  `)}
`;

export const NavItem = styled.li`
  margin-bottom: ${theme.spacing.xs};

  ${media.mobile(css`
    margin-bottom: 0;
    flex-shrink: 0;
    min-width: fit-content;
  `)}
`;

export const NavLink = styled(Link)<LayoutStyleProps>`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.md};
  color: ${props => props.$isActive ? theme.colors.primary : theme.colors.gray600};
  text-decoration: none;
  border-radius: ${theme.borderRadius.md};
  font-weight: ${props => props.$isActive ? theme.typography.fontWeight.semibold : theme.typography.fontWeight.normal};
  background-color: ${props => props.$isActive ? `${theme.colors.primary}10` : 'transparent'};
  transition: all 0.2s ease;

  &:hover {
    background-color: ${props => props.$isActive ? `${theme.colors.primary}20` : theme.colors.gray100};
    color: ${props => props.$isActive ? theme.colors.primary : theme.colors.gray700};
  }

  ${media.mobile(css`
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    gap: ${theme.spacing.xs};
    font-size: ${theme.typography.fontSize.sm};
    white-space: nowrap;
    min-width: fit-content;
    border-radius: ${theme.borderRadius.sm};
  `)}
`;

export const NavIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const MainContent = styled.main`
  flex: 1;
  margin-left: 250px;
  padding: ${theme.spacing.lg};
  min-height: 100vh;
  box-sizing: border-box;
  overflow-x: hidden;

  ${media.tablet(css`
    margin-left: 200px;
  `)}

  ${media.mobile(css`
    margin-left: 0;
    width: 100%;
    padding: ${theme.spacing.sm};
    overflow-x: hidden;
  `)}
`;

export const Header = styled.header`
  background-color: ${theme.colors.white};
  padding: ${theme.spacing.lg};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.sm};
  margin-bottom: ${theme.spacing.lg};

  ${media.mobile(css`
    padding: ${theme.spacing.md};
    margin-bottom: ${theme.spacing.md};
  `)}
`;

export const HeaderTitle = styled.h2`
  font-size: ${theme.typography.fontSize.xxl};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.gray800};
  margin: 0;

  ${media.mobile(css`
    font-size: ${theme.typography.fontSize.xl};
  `)}
`;

export const Content = styled.div`
  background-color: ${theme.colors.white};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.sm};
  padding: ${theme.spacing.lg};
  min-height: calc(100vh - 250px);
  width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;

  ${media.mobile(css`
    padding: ${theme.spacing.sm};
    min-height: auto;
    border-radius: ${theme.borderRadius.md};
    overflow-x: hidden;
  `)}
`;

export const UserInfo = styled.div`
  padding: ${theme.spacing.lg};
  border-top: 1px solid ${theme.colors.gray200};
  margin-top: auto;

  ${media.mobile(css`
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    display: flex;
    justify-content: space-between;
    align-items: center;
  `)}
`;

export const UserName = styled.div`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.gray700};
  margin-bottom: ${theme.spacing.sm};

  ${media.mobile(css`
    margin-bottom: 0;
  `)}
`;

export const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  background: none;
  border: none;
  color: ${theme.colors.gray600};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  padding: ${theme.spacing.xs};
  border-radius: ${theme.borderRadius.sm};
  transition: all 0.2s ease;

  &:hover {
    background-color: ${theme.colors.gray100};
    color: ${theme.colors.gray800};
  }

  ${media.mobile(css`
    padding: ${theme.spacing.xs};
  `)}
`;
