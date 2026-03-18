import React from "react";
import { Button, Tag, Tooltip } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";

const statusColor = {
  "CHƯA LÀM": "default",
  "ĐANG LÀM": "blue",
  "ĐÃ XONG": "green",
};

function TaskItem({ task, onEdit, onDelete }) {
  return (
    <li
      className="task-item"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 8px",
        borderBottom: "1px solid #f0f0f0",
        background: task.status === "ĐÃ XONG" ? "#f6ffed" : task.status === "ĐANG LÀM" ? "#e6f7ff" : "#fff",
        transition: "background 0.2s",
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <span style={{ fontWeight: 500, fontSize: 16 }}>{task.title}</span>
        {task.deadline && (
          <span style={{ marginLeft: 12, color: "#b83232", fontSize: 13 }}>
            Deadline: {task.deadline}
          </span>
        )}
        <Tag color={statusColor[task.status]} style={{ marginLeft: 12 }}>
          {task.status}
        </Tag>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <Tooltip title="Sửa">
          <Button
            icon={<EditOutlined />}
            type="primary"
            shape="circle"
            onClick={() => onEdit(task)}
            style={{ border: "none" }}
          />
        </Tooltip>
        <Tooltip title="Xóa">
          <Button
            icon={<DeleteOutlined />}
            type="default"
            danger
            shape="circle"
            onClick={() => onDelete(task.id)}
            style={{ border: "none" }}
          />
        </Tooltip>
      </div>
    </li>
  );
}

export default TaskItem;