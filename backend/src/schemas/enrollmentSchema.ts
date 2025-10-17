import Joi from 'joi';

const enrollmentCreateSchema = Joi.object({
  personId: Joi.number()
    .integer()
    .positive()
    .required()
    .messages({
      'number.base': 'ID da pessoa deve ser um número',
      'number.integer': 'ID da pessoa deve ser um número inteiro',
      'number.positive': 'ID da pessoa deve ser positivo',
      'any.required': 'ID da pessoa é obrigatório'
    }),
  
  courseId: Joi.number()
    .integer()
    .positive()
    .required()
    .messages({
      'number.base': 'ID do curso deve ser um número',
      'number.integer': 'ID do curso deve ser um número inteiro',
      'number.positive': 'ID do curso deve ser positivo',
      'any.required': 'ID do curso é obrigatório'
    }),
  
  active: Joi.boolean()
    .default(true)
    .messages({
      'boolean.base': 'Ativo deve ser verdadeiro ou falso'
    }),
  
  grade: Joi.number()
    .min(0)
    .max(10)
    .precision(1)
    .optional()
    .allow(null)
    .messages({
      'number.base': 'Nota deve ser um número',
      'number.min': 'Nota deve ser maior ou igual a 0',
      'number.max': 'Nota deve ser menor ou igual a 10'
    })
});

const enrollmentUpdateSchema = Joi.object({
  personId: Joi.number()
    .integer()
    .positive()
    .optional()
    .messages({
      'number.base': 'ID da pessoa deve ser um número',
      'number.integer': 'ID da pessoa deve ser um número inteiro',
      'number.positive': 'ID da pessoa deve ser positivo'
    }),
  
  courseId: Joi.number()
    .integer()
    .positive()
    .optional()
    .messages({
      'number.base': 'ID do curso deve ser um número',
      'number.integer': 'ID do curso deve ser um número inteiro',
      'number.positive': 'ID do curso deve ser positivo'
    }),
  
  active: Joi.boolean()
    .optional()
    .messages({
      'boolean.base': 'Ativo deve ser verdadeiro ou falso'
    }),
  
  grade: Joi.number()
    .min(0)
    .max(10)
    .precision(1)
    .optional()
    .allow(null)
    .messages({
      'number.base': 'Nota deve ser um número',
      'number.min': 'Nota deve ser maior ou igual a 0',
      'number.max': 'Nota deve ser menor ou igual a 10'
    })
});

export { enrollmentCreateSchema, enrollmentUpdateSchema };
