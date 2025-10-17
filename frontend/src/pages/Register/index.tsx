import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { registerAsyncThunk, clearError } from '../../store/slices/authSlice';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { toast } from 'react-toastify';
import {
  RegisterContainer,
  RegisterForm,
  RegisterTitle,
  RegisterSubtitle,
  FormRow,
  RegisterButton,
  LoginLink
} from './styles.ts';

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error, isAuthenticated } = useAppSelector(state => state.auth);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // Redirecionar se já estiver logado
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  // Limpar erro quando componente monta
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  // Limpar erro quando componente desmonta
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  // Mostrar toast de erro
  useEffect(() => {
    if (error) {
      toast.error(error);
      // Limpar o erro imediatamente após mostrar o toast
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      toast.error('Por favor, preencha todos os campos');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error('As senhas não coincidem');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    try {
      await dispatch(registerAsyncThunk({
        name: formData.name,
        email: formData.email,
        password: formData.password
      })).unwrap();
      toast.success('Conta criada com sucesso!');
      navigate('/dashboard');
    } catch (error) {
      // O erro já é tratado pelo useEffect acima
    }
  };

  return (
    <RegisterContainer>
      <RegisterForm onSubmit={handleSubmit}>
        <RegisterTitle>Sistema de Cursos</RegisterTitle>
        <RegisterSubtitle>Crie sua conta para continuar</RegisterSubtitle>

        <FormRow>
          <Input
            type="text"
            name="name"
            placeholder="Nome completo"
            value={formData.name}
            onChange={handleInputChange}
            disabled={loading}
            required
          />
        </FormRow>

        <FormRow>
          <Input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleInputChange}
            disabled={loading}
            required
          />
        </FormRow>

        <FormRow>
          <Input
            type="password"
            name="password"
            placeholder="Senha"
            value={formData.password}
            onChange={handleInputChange}
            disabled={loading}
            required
          />
        </FormRow>

        <FormRow>
          <Input
            type="password"
            name="confirmPassword"
            placeholder="Confirmar senha"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            disabled={loading}
            required
          />
        </FormRow>

        <RegisterButton>
          <Button
            type="submit"
            variant="primary"
            fullWidth
            loading={loading}
            disabled={loading}
          >
            {loading ? 'Criando conta...' : 'Criar conta'}
          </Button>
        </RegisterButton>

        <LoginLink>
          <p>
            Já tem uma conta?{' '}
            <a href="#" onClick={(e) => {
              e.preventDefault();
              navigate('/login');
            }}>
              Fazer login
            </a>
          </p>
        </LoginLink>
      </RegisterForm>
    </RegisterContainer>
  );
};
