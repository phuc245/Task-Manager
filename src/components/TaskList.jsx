import React from "react";
import { Table, Button, Tag, Tooltip } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";

const statusColor = {
  "CHƯA LÀM": "default",
  "ĐANG LÀM": "blue",
  "ĐÃ XONG": "green",
};

const columns = [
  {
    title: "Tên công việc",
    dataIndex: "title",
    key: "title",
    render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>,
  },
  {
    title: "Deadline",
    dataIndex: "deadline",
    key: "deadline",
    render: (date) => date ? <span style={{ color: '#b83232' }}>{date}</span> : "--",
  },
  {
    title: "Trạng thái",
    dataIndex: "status",
    key: "status",
    render: (status) => <Tag color={statusColor[status]}>{status}</Tag>,
  },
  {
    title: "",
    key: "actions",
    render: (_, task) => (
      <div style={{ display: "flex", gap: 8 }}>
        <Tooltip title="Sửa">
          <Button
            icon={<EditOutlined />}
            type="primary"
            shape="circle"
            onClick={() => task.onEdit(task)}
            style={{ border: "none" }}
          />
        </Tooltip>
        <Tooltip title="Xóa">
          <Button
            icon={<DeleteOutlined />}
            type="default"
            danger
            shape="circle"
            onClick={() => task.onDelete(task.id)}
            style={{ border: "none" }}
          />
        </Tooltip>
      </div>
    ),
  },
];

const TaskList = ({ tasks, onEdit, onDelete }) => {
  // Gắn callback vào từng task để Table dùng
  const dataSource = tasks.map(task => ({ ...task, onEdit, onDelete }));
  return (
    <Table
      dataSource={dataSource}
      columns={columns}
      rowKey="id"
      pagination={false}
      bordered
      style={{ background: '#fff', marginTop: 16 }}
    />
  );
};

export default TaskList;