import { useState } from "react";
import { Layout, Card, Typography } from "antd";
import useLocalStorage from "./hooks/useLocalStorage";
import TaskForm from "./components/TaskForm";
import TaskItem from "./components/TaskItem";
import EditTaskModal from "./components/EditTaskModal";
import FilterBar from "./components/FilterBar";
import DeadlineAlert from "./components/DeadlineAlert";
import Statistics from "./components/Statistics";
import "antd/dist/reset.css";

const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [editingTask, setEditingTask] = useState(null);

  // Thêm task
  const addTask = (task) => {
    setTasks(prev => {
      const updated = [...prev, task];
      window.localStorage.setItem("tasks", JSON.stringify(updated));
      return updated;
    });
  };

  // Sửa task
  const saveEditTask = (updatedTask) => {
    if (!updatedTask || !updatedTask.id) return;
    setTasks(prev => {
      const updated = prev.map(t => t && t.id === updatedTask.id ? updatedTask : t);
      window.localStorage.setItem("tasks", JSON.stringify(updated));
      return updated;
    });
    setEditingTask(null);
  };

  // Xóa task
  const deleteTask = (id) => {
    if (!id) return;
    setTasks(prev => {
      const updated = prev.filter(t => t && t.id !== id);
      window.localStorage.setItem("tasks", JSON.stringify(updated));
      return updated;
    });
  };

  // Lọc và tìm kiếm
  const filteredTasks = tasks.filter(task => {
    if (!task || !task.title) return false;
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || task.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Layout style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      <Header style={{ background: "#1677ff", padding: "0 24px" }}>
        <Title level={2} style={{ color: "#fff", margin: 0, width: '100%', textAlign: 'center' }}>Quản Lý Công Việc Cá Nhân</Title>
      </Header>
      <Content style={{ maxWidth: 600, margin: "32px auto", padding: 16 }}>
        <Card title="Thêm công việc" bordered={false} style={{ marginBottom: 24 }}>
          <TaskForm addTask={addTask} />
        </Card>
        <Card title="Thống kê & Cảnh báo" bordered={false} style={{ marginBottom: 24 }}>
          <Statistics tasks={tasks} />
          <DeadlineAlert tasks={tasks} />
        </Card>
        <Card title="Danh sách công việc" bordered={false}>
          <div style={{ marginBottom: 16, display: "flex", gap: 8 }}>
            <input
              className="search-input"
              type="text"
              placeholder="Tìm kiếm công việc..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ flex: 1, padding: 8, borderRadius: 6, border: "1px solid #ccc" }}
            />
            <FilterBar statusFilter={statusFilter} setStatusFilter={setStatusFilter} />
          </div>
          <ul className="task-list" style={{ padding: 0 }}>
            {filteredTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onEdit={() => setEditingTask(task)}
                onDelete={deleteTask}
              />
            ))}
          </ul>
        </Card>
        {editingTask && (
          <EditTaskModal
            task={editingTask}
            onSave={saveEditTask}
            onClose={() => setEditingTask(null)}
          />
        )}
      </Content>
    </Layout>
  );
}

export default App;



