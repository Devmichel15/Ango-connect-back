import { z } from 'zod';

export const registerGovernmentSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
});

export const loginGovernmentSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
});

export const createMunicipalitySchema = z.object({
  name: z.string().min(1, 'Nome do município é obrigatório'),
});