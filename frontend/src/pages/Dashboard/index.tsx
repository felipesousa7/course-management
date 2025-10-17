import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HiUsers, HiBookOpen, HiClipboardList } from 'react-icons/hi';
import {
  DashboardContainer,
  Card,
  CardIcon,
  CardTitle,
  CardDescription,
  WelcomeTitle,
  WelcomeContainer
} from './styles';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleCardClick = (path: string) => {
    navigate(path);
  };

  return (
    <WelcomeContainer>
      <WelcomeTitle>Bem-vindo ao Sistema de Gestão de Cursos</WelcomeTitle>
      
      <DashboardContainer>
        <Card onClick={() => handleCardClick('/people')}>
          <CardIcon>
            <HiUsers size={30} />
          </CardIcon>
          <CardTitle>Pessoas</CardTitle>
          <CardDescription>
            Gerencie o cadastro de pessoas, incluindo dados pessoais e informações de contato.
          </CardDescription>
        </Card>

        <Card onClick={() => handleCardClick('/courses')}>
          <CardIcon>
            <HiBookOpen size={30} />
          </CardIcon>
          <CardTitle>Cursos</CardTitle>
          <CardDescription>
            Cadastre e gerencie cursos, definindo carga horária, datas e valores.
          </CardDescription>
        </Card>

        <Card onClick={() => handleCardClick('/enrollments')}>
          <CardIcon>
            <HiClipboardList size={30} />
          </CardIcon>
          <CardTitle>Inscrições</CardTitle>
          <CardDescription>
            Controle as inscrições de pessoas nos cursos e gerencie os status.
          </CardDescription>
        </Card>
      </DashboardContainer>
    </WelcomeContainer>
  );
};
