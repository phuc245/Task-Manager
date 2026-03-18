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
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "12px 16px",
        borderBottom: "1px solid #f0f0f0",
        backgroundColor: task.status === "ĐÃ XONG" ? "#f6ffed" : "#fff",
        transition: "background 0.2s",
        cursor: "default",
      }}
      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = task.status === "ĐÃ XONG" ? "#e6ffdb" : "#f5f5f5"}
      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = task.status === "ĐÃ XONG" ? "#f6ffed" : "#fff"}
    >
      {/* Cột Tên */}
      <div style={{ width: "40%", fontWeight: 500, wordBreak: "break-word", paddingRight: 8 }}>
        {task.title}
      </div>

      {/* Cột Deadline */}
      <div style={{ width: "20%", color: task.deadline ? "#b83232" : "#999" }}>
        {task.deadline || "--"}
      </div>

      {/* Cột Trạng thái */}
      <div style={{ width: "20%" }}>
        <Tag
          color={statusColor[task.status] || "default"}
          style={{ minWidth: 90, textAlign: "center", margin: 0 }}
        >
          {task.status}
        </Tag>
      </div>

      {/* Cột Hành động */}
      <div style={{ width: "20%", display: "flex", justifyContent: "center", gap: 8 }}>
        <Tooltip title="Sửa">
          <Button
            icon={<EditOutlined />}
            type="primary"
            shape="circle"
            size="small"
            onClick={() => onEdit(task)}
          />
        </Tooltip>
        <Tooltip title="Xóa">
          <Button
            icon={<DeleteOutlined />}
            danger
            shape="circle"
            size="small"
            onClick={() => onDelete(task.id)}
          />
        </Tooltip>
      </div>
    </div>
  );
}

export default TaskItem;