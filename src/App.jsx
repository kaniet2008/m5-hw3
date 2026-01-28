import React, { useState } from 'react';
import { Input, Button, message } from 'antd';

const InputWithValidation = () => {
  const [text, setText] = useState('');

  const handleClick = () => {
    if (text.length > 10) {
      message.success('Вы ввели: Текст');
    } else {
      message.error('Ошибка! Текст должен быть больше 10 символов.');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '50px auto', textAlign: 'center' }}>
      <Input
        placeholder="Введите текст"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ marginBottom: 10 }}
      />
      <Button type="primary" onClick={handleClick}>
        Отправить
      </Button>
    </div>
  );
};

export default InputWithValidation;