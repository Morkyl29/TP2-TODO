# Architecture des composants
## Composants identifiés
### 1. Composant TaskList
- **Responsabilité** : Afficher la liste des tâches
- **Props** : tasks, onToggle, onEdit, onDelete
- **État local** : none

### 2. Composant TaskItem
- **Responsabilité** : Afficher une tâche individuelle
- **Props** : task, onToggle, onEdit, onDelete
- **État local** : none (ou si édition inline, l'état d'édition)

### 3. Composant TaskForm
- **Responsabilité** : Formulaire pour ajouter une nouvelle tâche
- **Props** : aucun tout viens du useTask
- **État local** : gestion des inputs du formulaire (title, date…)

### 4. Composant EditTaskForm
- **Responsabilité** : Formulaire pour modifier une tâche
- **Props** : task, onClose
- **État local** : valeurs du formulaire (modifiables)

### 5. Composant TaskStats
- **Responsabilité** : Afficher le graphique de statistique
- **Props** : task
- **État local** : none (ou si édition inline, l'état d'édition)

## Flux de données
[Expliquez comment les données circulent entre les composants]
Dans l’application, le hook useTasks gère toutes les données des tâches. Les pages récupèrent cet état et l’envoient aux composants comme TaskList, TaskItem, TaskForm et EditTaskForm grâce aux props. Quand un utilisateur ajoute, modifie, coche ou supprime une tâche, ces composants appellent les fonctions de useTasks, ce qui met à jour l’état général. L’interface se recharge alors automatiquement avec les nouvelles données. De son côté, TaskStats ne change rien : il lit simplement les tâches pour afficher ses graphiques. Le flux est donc simple : l’état vient de useTasks, descend dans les composants, et remonte seulement pour signaler les actions de l’utilisateur.

## Routes / Pages
- `/` - Page d'accueil avec liste des tâches
- `/stats` - Page de statistiques