import { json, Router } from 'express'
import pool from '../config/db.js'

const router = Router()

router.post('/', async (req, res) => {
    try {
        const {description, completed} = req.body;
        if(!description) {
            return res.status(400).json({ error: 'Description is required!' })
        }
        const newTodo = await pool.query(
            'INSERT INTO todo (description, completed) VALUES ($1, $2) RETURNING *',
            [description, completed || false]
        )
        res.json(newTodo.rows[0])
    } catch (err) {
        console.error(err.message)
        res.status(500).send('Server Error')
    }
})

router.get('/', async (req, res) => {
    try {
        const allTodos = await pool.query('SELECT * FROM todo')
        res.json(allTodos.rows)
    } catch (err) {
        console.error(err.message)
        res.status(500).json('Server Error')
    }
})

router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { description, completed } = req.body
        if(!description) {
            return res.status(400).json({ error: 'Description is required' })
        }
        const updatedTodo = await pool.query(
            'UPDATE todo SET description = $1, completed = $2 WHERE todo_id = $3 RETURNING *',
            [description, completed || false , id]
        )
        if(updatedTodo.rows.length === 0) {
            res.status(404).json({msg: 'Todo not found'})
        }
        res.json({
            message: 'todo was updated successfully',
            todo: updatedTodo.rows[0]
        })
    } catch (err) {
        console.error(err.message)
        res.status(500).json('Server Error')
    }
})

router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params
        const deletedTodo = await pool.query('DELETE FROM todo WHERE todo_id = $1 RETURNING *', [id])
        if(deletedTodo.rows.length === 0) {
            return res.status(404).json({ error: 'Todo not found' })
        }
        res.json('Todo deleted successfully')
    } catch (err) {
        console.error(err.message)
        res.status(500).json('Server Error')
    }
})

export default router;