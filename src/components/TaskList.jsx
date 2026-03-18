import React from "react";
import { Table, Tag, Button, Tooltip, Space } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";

const statusColor = {
  "CHƯA LÀM": "default",
  "ĐANG LÀM": "blue",
  "ĐÃ XONG": "green",
};

const TaskList = ({ tasks, onEdit, onDelete }) => {
  const columns = [
    {
      title: "Tên công việc",
      dataIndex: "title",
      key: "title",
      width: "20%",
      render: (text) => (
        <div style={{ wordWrap: "break-word", wordBreak: "break-word", whiteSpace: "normal", fontWeight: 500 }}>
          {text}
        </div>
      ),
    },
    {
      title: "Deadline",
      dataIndex: "deadline",
      key: "deadline",
      width: "15%",
      align: "center",
      render: (deadline) => <span style={{ color: deadline ? "#cf1322" : "#bfbfbf" }}>{deadline || "--"}</span>,
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      width: "20%",
      align: "center",
      render: (status) => (
        <Tag color={statusColor[status]} style={{ minWidth: 85, textAlign: "center" }}>
          {status}
        </Tag>
      ),
    },
    {
      title: "Thao tác",
      key: "action",
      width: "20%",
      align: "center",
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="Sửa"><Button type="primary" shape="circle" icon={<EditOutlined />} size="small" onClick={() => onEdit(record)} /></Tooltip>
          <Tooltip title="Xóa"><Button danger shape="circle" icon={<DeleteOutlined />} size="small" onClick={() => onDelete(record.id)} /></Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: "16px", background: "#fff", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
      <Table
        columns={columns}
        dataSource={tasks}
        rowKey="id"
        size="middle"
        rowClassName={(record) => record.status === "ĐÃ XONG" ? "row-completed" : ""}
        pagination={{
          pageSizeOptions: ["5", "10"],
          showSizeChanger: true,
          defaultPageSize: 5,
          position: ["bottomCenter"],
          hideOnSinglePage: false, // ÉP HIỂN THỊ PHÂN TRANG
          showTotal: (total) => `Tổng ${total} việc`,
        }}
      />
      <style jsx global>{`
        .row-completed { background-color: #f6ffed !important; }
        .ant-table-thead > tr > th { background-color: #fafafa !important; font-weight: 600 !important; }
        .ant-table-pagination.ant-table-pagination-center { margin: 20px 0 !important; }
      `}</style>
    </div>
  );
};

export default TaskList; 