import React, { useState } from "react";
import { Button, Text, TextInput, View, FlatList, StyleSheet } from "react-native";

export default function Index() {
  const [task, setTask] = useState("");
  const [todoList, setTodoList] = useState([]);
  const [completedList, setCompletedList] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const handleSaveTask = () => {
    if (task.trim() === "") return;

    if (editingId) {
      setTodoList(todoList.map(item => item.id === editingId ? { ...item, text: task } : item));
      setEditingId(null);
    } else {
      setTodoList([...todoList, { id: Date.now().toString(), text: task }]);
    }
    setTask("");
  };

  const deleteTask = (id, isCompleted) => {
    if (isCompleted) {
      setCompletedList(completedList.filter(item => item.id !== id));
    } else {
      setTodoList(todoList.filter(item => item.id !== id));
    }
  };

  const completeTask = (id) => {
    const itemToComplete = todoList.find(item => item.id === id);
    setTodoList(todoList.filter(item => item.id !== id));
    setCompletedList([...completedList, itemToComplete]);
  };

  const startEdit = (item) => {
    setTask(item.text);
    setEditingId(item.id);
  };

  const renderTask = ({ item, isCompleted }) => (
    <View style={styles.taskItem}>
      <Text style={isCompleted ? styles.completedText : null}>{item.text}</Text>
      <View style={{ flexDirection: 'row' }}>
        {!isCompleted && (
          <>
            <Button title="Edit" onPress={() => startEdit(item)} color="orange" />
            <Button title="Done" onPress={() => completeTask(item.id)} color="green" />
          </>
        )}
        <Button title="X" onPress={() => deleteTask(item.id, isCompleted)} color="red" />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>To-do List</Text>
      
      <TextInput 
        style={styles.input}
        placeholder="Enter a task" 
        value={task}
        onChangeText={setTask}
      />
      <Button title={editingId ? "Update Task" : "Create Task"} onPress={handleSaveTask} />

      <Text style={styles.subtitle}>Tasks to do</Text>
      <FlatList 
        data={todoList} 
        renderItem={(props) => renderTask({ ...props, isCompleted: false })} 
        keyExtractor={item => item.id} 
      />

      <Text style={styles.subtitle}>Completed</Text>
      <FlatList 
        data={completedList} 
        renderItem={(props) => renderTask({ ...props, isCompleted: true })} 
        keyExtractor={item => item.id} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 40, backgroundColor: '#fff' },
  title: { fontSize: 30, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  subtitle: { fontSize: 20, fontWeight: 'bold', marginTop: 20, color: '#555' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 5 },
  taskItem: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 10, 
    borderBottomWidth: 1, 
    borderColor: '#eee' 
  },
  completedText: { textDecorationLine: 'line-through', color: 'gray' }
});