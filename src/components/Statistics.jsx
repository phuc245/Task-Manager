import React from 'react';
import { Row, Col, Statistic, Card, Progress } from 'antd';
import { CheckCircleOutlined, SyncOutlined, ExclamationCircleOutlined, ProjectOutlined } from '@ant-design/icons';

const Statistics = ({ tasks }) => {
  // Đảm bảo logic tính toán khớp với trạng thái trong hệ thống của bạn
  const validTasks = tasks.filter(task => task && task.status);
  const total = validTasks.length;
  const completed = validTasks.filter(task => task.status === 'ĐÃ XONG').length;
  const inProgress = validTasks.filter(task => task.status === 'ĐANG LÀM').length;
  const overdue = validTasks.filter(task => {
    if (!task.deadline || task.status === 'ĐÃ XONG') return false;
    return new Date(task.deadline) < new Date();
  }).length;

  // Tính phần trăm hoàn thành để hiển thị thanh Progress
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div style={{ marginBottom: 24 }}>
      <Row gutter={[16, 16]}>
        {/* Tổng số */}
        <Col span={6}>
          <Card bordered={false} bodyStyle={{ padding: '15px' }}>
            <Statistic
              title="Tổng việc"
              value={total}
              prefix={<ProjectOutlined style={{ color: '#1677ff' }} />}
            />
          </Card>
        </Col>

        {/* Hoàn thành */}
        <Col span={6}>
          <Card bordered={false} bodyStyle={{ padding: '15px' }}>
            <Statistic
              title="Đã xong"
              value={completed}
              valueStyle={{ color: '#3f8600' }}
              prefix={<CheckCircleOutlined />}
            />
          </Card>
        </Col>

        {/* Đang làm */}
        <Col span={6}>
          <Card bordered={false} bodyStyle={{ padding: '15px' }}>
            <Statistic
              title="Đang làm"
              value={inProgress}
              valueStyle={{ color: '#1677ff' }}
              prefix={<SyncOutlined spin={inProgress > 0} />}
            />
          </Card>
        </Col>

        {/* Quá hạn */}
        <Col span={6}>
          <Card bordered={false} bodyStyle={{ padding: '15px' }}>
            <Statistic
              title="Quá hạn"
              value={overdue}
              valueStyle={{ color: '#cf1322' }}
              prefix={<ExclamationCircleOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* Thanh tiến độ tổng quan */}
      <div style={{ marginTop: 20, padding: '0 10px' }}>
        <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontWeight: 500, color: '#595959' }}>Tiến độ hoàn thành</span>
          <span style={{ fontWeight: 'bold', color: '#1677ff' }}>{percent}%</span>
        </div>
        <Progress
          percent={percent}
          status="active"
          strokeColor={{ '0%': '#108ee9', '100%': '#87d068' }}
          showInfo={false}
        />
      </div>
    </div>
  );
};

export default Statistics;