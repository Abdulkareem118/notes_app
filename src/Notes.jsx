import React, { useState } from 'react';
import { Layout, Input, Button, List, Typography, Space, message } from 'antd';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import 'antd/dist/reset.css';

const { Header, Content, Footer } = Layout;

function Notes() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState('');

  const addNote = () => {
    if (!input.trim()) {
      message.warning('Note cannot be empty');
      return;
    }
    setNotes([...notes, input]);
    setInput('');
    message.success('Note added!');
  };

  const deleteNote = (index) => {
    const newNotes = notes.filter((_, i) => i !== index);
    setNotes(newNotes);
    message.info('Note deleted');
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ color: 'white', fontSize: '24px' }}>📝 My Notes App</Header>

      <Content style={{ padding: '20px 50px' }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <Input
            placeholder="Write your note here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onPressEnter={addNote}
            addonAfter={
              <Button type="primary" icon={<PlusOutlined />} onClick={addNote}>
                Add
              </Button>
            }
          />

          <List
            bordered
            dataSource={notes}
            locale={{ emptyText: 'No notes yet' }}
            renderItem={(note, index) => (
              <List.Item
                actions={[
                  <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => deleteNote(index)}
                  >
                    Delete
                  </Button>,
                ]}
              >
                <Typography.Text>{note}</Typography.Text>
              </List.Item>
            )}
          />
        </Space>
      </Content>

      <Footer style={{ textAlign: 'center' }}>
        © {new Date().getFullYear()} Notes App with Ant Design
      </Footer>
    </Layout>
  );
}

export default Notes;
