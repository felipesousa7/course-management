import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { loginAsyncThunk, clearError } from '../../store/slices/authSlice';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { toast } from 'react-toastify';
import {
  LoginContainer,
  LoginForm,
  LoginTitle,
  LoginSubtitle,
  FormRow,
  LoginButton,
  RegisterLink
} from './styles';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error, isAuthenticated } = useAppSelector(state => state.auth);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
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

    if (!formData.email || !formData.password) {
      toast.error('Por favor, preencha todos os campos');
      return;
    }

    try {
      await dispatch(loginAsyncThunk(formData)).unwrap();
      toast.success('Login realizado com sucesso!');
      navigate('/dashboard');
    } catch (error) {
      // O erro já é tratado pelo useEffect acima
    }
  };

  return (
    <LoginContainer>
      <LoginForm onSubmit={handleSubmit}>
        <LoginTitle>Sistema de Cursos</LoginTitle>
        <LoginSubtitle>Faça login para continuar</LoginSubtitle>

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

        <LoginButton>
          <Button
            type="submit"
            variant="primary"
            fullWidth
            loading={loading}
            disabled={loading}
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </Button>
        </LoginButton>

        <RegisterLink>
          <p>
            Não tem uma conta?{' '}
            <a href="#" onClick={(e) => {
              e.preventDefault();
              navigate('/register');
            }}>
              Criar conta
            </a>
          </p>
        </RegisterLink>
      </LoginForm>
    </LoginContainer>
  );
};
