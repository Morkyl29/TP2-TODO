import React from "react";


export function useTasks() {
const [tasks, setTasks] = React.useState([]);
const [loading, setLoading] = React.useState(true);
const [error, setError] = React.useState(null);


// Charger toutes les tâches
const loadTasks = React.useCallback(async () => {
try {
setLoading(true);
// TODO: Appeler l'API pour récupérer les tâches
    const reponse = await fetch("http://localhost:8888/progSpecialise/tp2-todo/api/tasks.php");
    const data = await reponse.json();
    setTasks(data)
// TODO: Mettre à jour le state tasks
} catch (err) {
// TODO: Gérer l'erreur
    console.error(err);
    alert("Impossible de charger les tâches");
} finally {
setLoading(false);
}
}, []);


// Ajouter une tâche
const addTask = React.useCallback(async (title, dueDate) => {
// TODO: Valider les données
if(!title.trim()){
    alert("Le titre est requis");
    return;
}
try{
    await fetch("http://localhost:8888/progSpecialise/tp2-todo/api/tasks.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, dueDate })
    });
    await loadTasks();
}
catch (err){
    console.error(err);
    alert("Impossible de charger les tâches");
}
// TODO: Appeler l'API POST
// TODO: Rafraîchir la liste
}, [tasks, loadTasks]);


// Modifier le statut d'une tâche
const toggleTask = React.useCallback(async (taskId) => {
// TODO: Trouver la tâche actuelle
const task = tasks.find(task => task.id === taskId);
if(!task){
    return
}
// TODO: Appeler l'API PUT avec le nouveau statut
try {
    const newCompleted = Number(task.is_completed) ? 0 : 1;

    setTasks((tasks) =>
        tasks.map((task) =>
            task.id === taskId ? { ...task, is_completed: newCompleted } : task
        )
    );


    await fetch(`http://localhost:8888/progSpecialise/tp2-todo/api/tasks.php?id=${taskId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title: task.title,
            due_date: task.dueDate,
            is_completed: newCompleted
        })
    });
    await loadTasks();
} catch (err) {
    console.error(err);
    alert("Impossible de modifier le statut de la tâche");
}
// TODO: Mettre à jour le state
}, [tasks, loadTasks]);


// Modifier une tâche
const editTask = React.useCallback(async (taskId, title, dueDate) => {
    if (!title.trim()) {
        alert("Le titre est requis");
        return;
    }
// TODO: Appeler l'API PUT
try {
    await fetch(`http://localhost:8888/progSpecialise/tp2-todo/api/tasks.php?id=${taskId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title,
            due_date: dueDate,
        })
    });
    await loadTasks();
} catch (err) {
    console.error(err);
    alert("Impossible de modifier la tâche");
}
// TODO: Mettre à jour le state
}, [loadTasks]);


// Supprimer une tâche
const deleteTask = React.useCallback(async (taskId) => {
// TODO: Demander confirmation
if(!confirm("Voulez-vous vraiment supprimer cette tâche ?")){
    return
}
// TODO: Appeler l'API DELETE
try {
    await fetch(`http://localhost:8888/progSpecialise/tp2-todo/api/tasks.php?id=${taskId}`, {
      method: "DELETE",
    });

    await loadTasks();
} catch (err) {
    console.error(err);
    alert("Impossible de supprimer la tâche");
}
// TODO: Mettre à jour le state
}, [loadTasks]);
React.useEffect(() => {
loadTasks();
}, [loadTasks]);
return { tasks, loading, error, loadTasks, addTask, toggleTask, editTask, deleteTask };
}