import React from 'react';
import { useLocation } from 'react-router-dom';
import { 
  HiHome, 
  HiUsers, 
  HiBookOpen, 
  HiClipboardList,
  HiLogout
} from 'react-icons/hi';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { logout } from '../../store/slices/authSlice';
import { toast } from 'react-toastify';
import { 
  LayoutContainer, 
  Sidebar, 
  Logo, 
  LogoText, 
  Nav, 
  NavList, 
  NavItem, 
  NavLink, 
  NavIcon, 
  MainContent, 
  Header, 
  HeaderTitle, 
  Content,
  UserInfo,
  UserName,
  LogoutButton
} from './styles';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
}

const navigationItems = [
  { path: '/dashboard', label: 'Dashboard', icon: HiHome },
  { path: '/people', label: 'Pessoas', icon: HiUsers },
  { path: '/courses', label: 'Cursos', icon: HiBookOpen },
  { path: '/enrollments', label: 'Inscrições', icon: HiClipboardList },
];

export const Layout: React.FC<LayoutProps> = ({ children, title }) => {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(state => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logout realizado com sucesso!');
  };

  return (
    <LayoutContainer>
      <Sidebar>
        <Logo>
          <LogoText>Sistema de Cursos</LogoText>
        </Logo>
        <Nav>
          <NavList>
            {navigationItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <NavItem key={item.path}>
                  <NavLink
                    to={item.path}
                    $isActive={location.pathname === item.path}
                  >
                    <NavIcon>
                      <IconComponent size={20} />
                    </NavIcon>
                    {item.label}
                  </NavLink>
                </NavItem>
              );
            })}
          </NavList>
        </Nav>
        <UserInfo>
          <UserName>{user?.name || 'Usuário'}</UserName>
          <LogoutButton onClick={handleLogout}>
            <HiLogout size={16} />
            Sair
          </LogoutButton>
        </UserInfo>
      </Sidebar>
      <MainContent>
        <Header>
          <HeaderTitle>{title}</HeaderTitle>
        </Header>
        <Content>
          {children}
        </Content>
      </MainContent>
    </LayoutContainer>
  );
};