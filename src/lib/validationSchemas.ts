import { z } from 'zod';

export const createGovernmentSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  email: z.string().email('Email inválido'),
  province: z.string().min(1, 'Província é obrigatória'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
});

export const loginGovernmentSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
});

export const loginMunicipalitySchema = z.object({
  username: z.string().min(1, 'Username é obrigatório'),
  password: z.string().min(1, 'Senha é obrigatória'),
});

export const createMunicipalitySchema = z.object({
  name: z.string().min(1, 'Nome do município é obrigatório'),
  username: z.string().min(1, 'Username é obrigatório'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
});