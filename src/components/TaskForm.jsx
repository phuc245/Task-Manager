import { useState } from "react";
import { Form, Input, DatePicker, Select, Button } from "antd";

const { Option } = Select;

function TaskForm({ addTask }) {
  const [form] = Form.useForm();

  const handleFinish = (values) => {
    const newTask = {
      id: Date.now(),
      title: values.title,
      deadline: values.deadline ? values.deadline.format("YYYY-MM-DD") : "",
      status: values.status,
    };
    addTask(newTask);
    form.resetFields();
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleFinish}
      style={{ width: "100%" }}
    >
      <Form.Item
        label="Tên công việc"
        name="title"
        rules={[{ required: true, message: "Nhập tên công việc!" }]}
      >
        <Input placeholder="Nhập công việc..." />
      </Form.Item>
      <Form.Item label="Deadline" name="deadline">
        <DatePicker style={{ width: "100%" }} />
      </Form.Item>
      <Form.Item label="Trạng thái" name="status" initialValue="CHƯA LÀM">
        <Select>
          <Option value="CHƯA LÀM">Chưa làm</Option>
          <Option value="ĐANG LÀM">Đang làm</Option>
          <Option value="ĐÃ XONG">Đã xong</Option>
        </Select>
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" block>Thêm</Button>
      </Form.Item>
    </Form>
  );
}

export default TaskForm;