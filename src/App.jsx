import { useState } from "react";
import { Layout, Card, Typography } from "antd";
import useLocalStorage from "./hooks/useLocalStorage";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList"; // ĐÃ ĐỔI TỪ TaskItem SANG TaskList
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

  const addTask = (task) => {
    setTasks(prev => [...prev, task]);
  };

  const saveEditTask = (updatedTask) => {
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    setEditingTask(null);
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || task.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Layout style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      <Header style={{ background: "#1677ff", padding: "0 24px", display: 'flex', alignItems: 'center' }}>
        <Title level={2} style={{ color: "#fff", margin: 0, width: '100%', textAlign: 'center' }}>
          Quản Lý Công Việc Cá Nhân
        </Title>
      </Header>

      <Content style={{ maxWidth: 800, margin: "32px auto", padding: "0 16px", width: '100%' }}>
        <Card title="Thêm công việc" bordered={false} style={{ marginBottom: 24, borderRadius: 12 }}>
          <TaskForm addTask={addTask} />
        </Card>

        <Card title="Tổng quan hiệu suất" bordered={false} style={{ marginBottom: 24, borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
          <Statistics tasks={tasks} />
          <DeadlineAlert tasks={tasks} />
        </Card>

        <Card title="Danh sách công việc" bordered={false} style={{ borderRadius: 12 }}>
          <div style={{ marginBottom: 16, display: "flex", gap: 12 }}>
            <input
              type="text"
              placeholder="Tìm kiếm công việc..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ flex: 1, padding: "8px 12px", borderRadius: 8, border: "1px solid #d9d9d9" }}
            />
            <FilterBar statusFilter={statusFilter} setStatusFilter={setStatusFilter} />
          </div>

          {/* DÙNG TASKLIST ĐỂ HIỆN BẢNG VÀ PHÂN TRANG */}
          <TaskList
            tasks={filteredTasks}
            onEdit={(task) => setEditingTask(task)}
            onDelete={deleteTask}
          />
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