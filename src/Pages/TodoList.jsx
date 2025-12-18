import React, { useState, useEffect } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import '../CSS/todo.css';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

const TodoList = () => {
    const [todo, setTodo] = useState('');
    const [status, setStatus] = useState(false);
    const [todoArray, setTodoArray] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState('');

    const fetchTodos = async () => {
        try {
            const response = await axios.get("http://localhost:5000/csbs/gettodo");
            setTodoArray(response.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchTodos();
    }, []);
    
    const postTodo = async () => {
        if (!todo.trim()) {
            alert('Please enter a task');
            return;
        }
        try {
            await axios.post("http://localhost:5000/csbs/addtodo", { todo });
            setTodo('');
            setStatus(true);
            fetchTodos();
            setTimeout(() => setStatus(false), 3000);
        } catch (err) {
            console.error(err);
        }
    };

    const deleteTodo = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/csbs/deletetodo/${id}`);
            fetchTodos();
        } catch (err) {
            console.error(err);
        }
    };

    const startEdit = (id, currentText) => {
        setEditingId(id);
        setEditText(currentText);
    };

    const updateTodo = async (id) => {
        try {
            await axios.put(`http://localhost:5000/csbs/updatetodo/${id}`, { todo: editText });
            setEditingId(null);
            setEditText('');
            fetchTodos();
        } catch (err) {
            console.error(err);
        }
    };
    
    return (
        <div className="todolist">
            <Typography variant="h2" gutterBottom>
                Todo List
            </Typography>
            <div className="box">
                <Box sx={{ width: 500, maxWidth: '100%' }}>
                    <TextField
                        fullWidth
                        label="Enter your task"
                        id="fullWidth"
                        value={todo}
                        onChange={(e) => setTodo(e.target.value)} />
                </Box>
                <Stack spacing={2} direction="row">
                    <Button
                        variant="contained"
                        className="button"
                        onClick={postTodo} >
                        ADD TODO LIST
                    </Button>
                </Stack>
            </div>
            {
                status && (
                    <div style={{
                        position: "fixed",
                        top: "20px",
                        right: "20px",
                        zIndex: "9999",
                    }}>
                        <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
                            Todo has been Posted.
                        </Alert>
                    </div>
                )
            }
            
            <div style={{ marginTop: '20px', width: '500px', maxWidth: '100%' }}>
                <Typography variant="h4" gutterBottom>
                    Your Todos
                </Typography>
                <List>
                    {todoArray.map((item) => (
                        <ListItem key={item._id} divider>
                            {editingId === item._id ? (
                                <TextField
                                    fullWidth
                                    value={editText}
                                    onChange={(e) => setEditText(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && updateTodo(item._id)}
                                />
                            ) : (
                                <ListItemText primary={item.todo} />
                            )}
                            {editingId === item._id ? (
                                <IconButton onClick={() => updateTodo(item._id)}>
                                    Save
                                </IconButton>
                            ) : (
                                <IconButton onClick={() => startEdit(item._id, item.todo)}>
                                    <EditIcon />
                                </IconButton>
                            )}
                            <IconButton onClick={() => deleteTodo(item._id)}>
                                <DeleteIcon />
                            </IconButton>
                        </ListItem>
                    ))}
                </List>
            </div>
        </div>
    )
}

export default TodoList