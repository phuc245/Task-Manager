import React, { useEffect } from "react"; // Dùng useEffect chuẩn hơn useState để update form
import { Modal, Form, Input, DatePicker, Select, Button, Space } from "antd";
import dayjs from "dayjs";

const { Option } = Select;

function EditTaskModal({ task, onSave, onClose }) {
  const [form] = Form.useForm();

  // Mỗi khi task thay đổi, cập nhật lại giá trị cho Form
  useEffect(() => {
    if (task) {
      form.setFieldsValue({
        title: task.title,
        deadline: task.deadline ? dayjs(task.deadline) : undefined,
        status: task.status,
      });
    }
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
      title="📝 Chỉnh sửa công việc"
      onCancel={onClose}
      footer={null}
      centered
      destroyOnClose // Xóa dữ liệu cũ khi đóng modal
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        style={{ marginTop: 16 }}
      >
        <Form.Item
          label="Tên công việc"
          name="title"
          rules={[{ required: true, message: "Vui lòng nhập tên công việc!" }]}
        >
          <Input placeholder="Ví dụ: Học ReactJS..." allowClear />
        </Form.Item>

        <Form.Item label="Hạn chót" name="deadline">
          <DatePicker style={{ width: '100%' }} placeholder="Chọn ngày hết hạn" />
        </Form.Item>

        <Form.Item
          label="Trạng thái"
          name="status"
          rules={[{ required: true, message: "Vui lòng chọn trạng thái!" }]}
        >
          <Select placeholder="Chọn trạng thái">
            <Option value="CHƯA LÀM"> Chưa làm</Option>
            <Option value="ĐANG LÀM"> Đang làm</Option>
            <Option value="ĐÃ XONG"> Đã xong</Option>
          </Select>
        </Form.Item>

        <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
          <Space>
            <Button onClick={onClose}>Hủy</Button>
            <Button type="primary" htmlType="submit">
              Lưu thay đổi
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default EditTaskModal;