import pool from './db'

// Функции для работы с кейсами
export const getCases = async () => {
  const result = await pool.query(`
    SELECT 
      c.id,
      c.title,
      c.description,
      c.initial_health,
      c.created_by
    FROM "Case" c
    ORDER BY c.id DESC
  `)
  return result.rows
}

export const getCaseById = async (id: string) => {
  const caseResult = await pool.query(`
    SELECT 
      c.id,
      c.title,
      c.description,
      c.initial_health,
      c.created_by
    FROM "Case" c
    WHERE c.id = $1
  `, [id])
  
  if (caseResult.rows.length === 0) {
    return null
  }
  
  // Получаем первый вопрос
  const firstQuestionResult = await pool.query(`
    SELECT 
      q.id,
      q.text,
      q.image,
      q.is_end
    FROM "Question" q
    WHERE q.case_id = $1
    ORDER BY q.id
    LIMIT 1
  `, [id])
  
  return {
    ...caseResult.rows[0],
    first_question: firstQuestionResult.rows[0]
  }
}

export const createCase = async (title: string, description: string, initial_health: number, created_by: number) => {
  const result = await pool.query(`
    INSERT INTO "Case" (title, description, initial_health, created_by)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `, [title, description, initial_health, created_by])
  
  return result.rows[0]
}

// Функции для работы с вопросами
export const getQuestionById = async (questionId: string) => {
  // Получаем вопрос
  const questionResult = await pool.query(`
    SELECT 
      q.id,
      q.case_id,
      q.text,
      q.image,
      q.is_end
    FROM "Question" q
    WHERE q.id = $1
  `, [questionId])
  
  if (questionResult.rows.length === 0) {
    return null
  }
  
  // Получаем ответы для этого вопроса
  const answersResult = await pool.query(`
    SELECT 
      a.id,
      a.text,
      a.next_question_id,
      a.health_change,
      a.feedback
    FROM "Answer" a
    WHERE a.question_id = $1
    ORDER BY a.id
  `, [questionId])
  
  const question = questionResult.rows[0]
  const answers = answersResult.rows
  
  return {
    ...question,
    answers
  }
}

