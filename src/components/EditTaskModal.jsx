import { useState } from "react";
import { Modal, Form, Input, DatePicker, Select, Button } from "antd";
import dayjs from "dayjs"; // Thêm import dayjs

const { Option } = Select;

function EditTaskModal({ task, onSave, onClose }) {
  const [form] = Form.useForm();

  // Khởi tạo form với dữ liệu task
  useState(() => {
    form.setFieldsValue({
      title: task.title,
      deadline: task.deadline ? dayjs(task.deadline) : undefined, // Chuyển string thành dayjs object
      status: task.status,
    });
  }, [task, form]);

  const handleFinish = (values) => {
    onSave({
      ...task,
      title: values.title,
      deadline: values.deadline ? values.deadline.format("YYYY-MM-DD") : "",
      status: values.status,
    });
    onClose();
  };

  return (
    <Modal
      open={true}
      title="Sửa công việc"
      onCancel={onClose}
      footer={null}
      centered
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={{
          title: task.title,
          deadline: task.deadline ? dayjs(task.deadline) : undefined, // Sửa ở đây
          status: task.status,
        }}
      >
        <Form.Item
          label="Tên công việc"
          name="title"
          rules={[{ required: true, message: "Nhập tên công việc!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Hạn chót"
          name="deadline"
        >
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          label="Trạng thái"
          name="status"
          rules={[{ required: true, message: "Chọn trạng thái!" }]}
        >
          <Select>
            <Option value="pending">Chưa hoàn thành</Option>
            <Option value="completed">Đã hoàn thành</Option>
          </Select>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>
            Lưu
          </Button>
          <Button onClick={onClose}>Hủy</Button>
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default EditTaskModal;