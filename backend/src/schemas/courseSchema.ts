import Joi from 'joi';

const courseCreateSchema = Joi.object({
  name: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      'string.min': 'Nome deve ter pelo menos 2 caracteres',
      'string.max': 'Nome deve ter no máximo 100 caracteres',
      'any.required': 'Nome é obrigatório'
    }),
  
  description: Joi.string()
    .max(500)
    .optional()
    .allow('')
    .messages({
      'string.max': 'Descrição deve ter no máximo 500 caracteres'
    }),
  
  workload: Joi.number()
    .integer()
    .min(1)
    .max(1000)
    .required()
    .messages({
      'number.base': 'Carga horária deve ser um número',
      'number.integer': 'Carga horária deve ser um número inteiro',
      'number.min': 'Carga horária deve ser pelo menos 1 hora',
      'number.max': 'Carga horária deve ser no máximo 1000 horas',
      'any.required': 'Carga horária é obrigatória'
    }),
  
  startDate: Joi.date()
    .optional()
    .allow(null)
    .messages({
      'date.base': 'Data de início deve ser uma data válida'
    }),
  
  endDate: Joi.date()
    .min(Joi.ref('startDate'))
    .optional()
    .allow(null)
    .messages({
      'date.base': 'Data de fim deve ser uma data válida',
      'date.min': 'Data de fim deve ser posterior à data de início'
    })
});

const courseUpdateSchema = Joi.object({
  name: Joi.string()
    .min(2)
    .max(100)
    .optional()
    .messages({
      'string.min': 'Nome deve ter pelo menos 2 caracteres',
      'string.max': 'Nome deve ter no máximo 100 caracteres'
    }),
  
  description: Joi.string()
    .max(500)
    .optional()
    .allow('')
    .messages({
      'string.max': 'Descrição deve ter no máximo 500 caracteres'
    }),
  
  workload: Joi.number()
    .integer()
    .min(1)
    .max(1000)
    .optional()
    .messages({
      'number.base': 'Carga horária deve ser um número',
      'number.integer': 'Carga horária deve ser um número inteiro',
      'number.min': 'Carga horária deve ser pelo menos 1 hora',
      'number.max': 'Carga horária deve ser no máximo 1000 horas'
    }),
  
  startDate: Joi.date()
    .optional()
    .allow(null)
    .messages({
      'date.base': 'Data de início deve ser uma data válida'
    }),
  
  endDate: Joi.date()
    .optional()
    .allow(null)
    .messages({
      'date.base': 'Data de fim deve ser uma data válida'
    })
}).custom((value, helpers) => {
  // Validação customizada para garantir que endDate seja posterior a startDate
  if (value.startDate && value.endDate) {
    if (new Date(value.endDate) <= new Date(value.startDate)) {
      return helpers.error('date.endDate.after');
    }
  }
  return value;
}).messages({
  'date.endDate.after': 'Data de fim deve ser posterior à data de início'
});

export { courseCreateSchema, courseUpdateSchema };
