import React from 'react';
import { Alert, Space, Badge, Typography, List, Tag } from 'antd';
import { ClockCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';

const { Text } = Typography;

function DeadlineAlert({ tasks }) {
  const currentDate = new Date();

  const getDaysDiff = (deadlineStr) => {
    const deadline = new Date(deadlineStr);
    const start = new Date(new Date().setHours(0, 0, 0, 0));
    const end = new Date(deadline.setHours(0, 0, 0, 0));
    const diffTime = start - end;
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  };

  const upcomingDeadlines = tasks.filter(task => {
    if (!task || !task.deadline || task.status === "ĐÃ XONG") return false;
    const deadlineDate = new Date(task.deadline);
    const timeDiff = (deadlineDate - currentDate) / (1000 * 3600 * 24);
    return timeDiff >= 0 && timeDiff <= 2;
  });

  const overdueTasks = tasks.filter(task => {
    if (!task || !task.deadline || task.status === "ĐÃ XONG") return false;
    const deadlineDate = new Date(task.deadline);
    return deadlineDate < new Date().setHours(0, 0, 0, 0);
  });

  if (upcomingDeadlines.length === 0 && overdueTasks.length === 0) return null;

  return (
    <Space direction="vertical" style={{ width: '100%', marginTop: 16 }} size="middle">

      {/* CẢNH BÁO QUÁ HẠN */}
      {overdueTasks.length > 0 && (
        <Alert
          message={<Text strong style={{ color: '#cf1322' }}>CÔNG VIỆC ĐÃ QUÁ HẠN</Text>}
          description={
            /* CHỈ CUỘN PHẦN DANH SÁCH NÀY */
            <div style={{ maxHeight: '150px', overflowY: 'auto', paddingRight: '5px' }} className="inner-scroll">
              <List
                size="small"
                dataSource={overdueTasks}
                renderItem={task => {
                  const daysLate = getDaysDiff(task.deadline);
                  return (
                    <List.Item style={{ border: 'none', padding: '4px 0', display: 'flex', justifyContent: 'space-between' }}>
                      <Badge status="error" text={<Text strong>{task.title}</Text>} />
                      <Space size="small">
                        <Text type="secondary" style={{ fontSize: '11px' }}>Thời hạn: {task.deadline}</Text>
                        <Tag color="error" bordered={false} style={{ fontSize: '10px' }}>Trễ {daysLate} n</Tag>
                      </Space>
                    </List.Item>
                  );
                }}
              />
            </div>
          }
          type="error"
          showIcon
          icon={<CloseCircleOutlined />}
          style={{ borderRadius: 8, borderLeft: '5px solid #ff4d4f' }}
        />
      )}

      {/* CẢNH BÁO SẮP TỚI HẠN */}
      {upcomingDeadlines.length > 0 && (
        <Alert
          message={<Text strong style={{ color: '#d48806' }}>CÔNG VIỆC SẮP ĐẾN HẠN</Text>}
          description={
            <div style={{ maxHeight: '100px', overflowY: 'auto', paddingRight: '5px' }} className="inner-scroll">
              <List
                size="small"
                dataSource={upcomingDeadlines}
                renderItem={task => (
                  <List.Item style={{ border: 'none', padding: '4px 0' }}>
                    <Badge status="warning" text={task.title} />
                    <Text style={{ fontSize: '11px', marginLeft: 8, color: '#d48806' }}>
                      - Thời hạn: {task.deadline}
                    </Text>
                  </List.Item>
                )}
              />
            </div>
          }
          type="warning"
          showIcon
          icon={<ClockCircleOutlined />}
          style={{ borderRadius: 8, borderLeft: '5px solid #faad14' }}
        />
      )}

      <style jsx>{`
        .inner-scroll::-webkit-scrollbar { width: 3px; }
        .inner-scroll::-webkit-scrollbar-thumb { background: #ffccc7; border-radius: 10px; }
        .inner-scroll::-webkit-scrollbar-track { background: transparent; }
      `}</style>
    </Space>
  );
}

export default DeadlineAlert;