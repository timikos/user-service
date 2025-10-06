import { useState } from "react";
import { classNames } from "shared/lib/classNames/classNames";
import { Button } from "shared/ui/Button/Button";
import { sendMessages } from 'shared/api/kafkaUsers';
import { connectWs } from "../libs/ws";

import cls from './Kafka.module.scss';

const Kafka = () => {
    const [text, setText] = useState('')

    connectWs()

    const handlePostMessagesWithWS = () => {
        sendMessages({ ws: true})
        setText(`Отправлено с WS`)
    }

    const handlePostMessagesWithoutWS = () => {
        sendMessages({ ws: false})
        setText(`Отправлено без WS`)
    }
   
    return (
        <section className={classNames(cls.container, {}, [])}>
            <h2>KAFKA</h2>
            <div className={classNames(cls.text, {}, [])}>{text}</div>
            <div className={classNames(cls.buttons, {}, [])}>
                <Button onClick={handlePostMessagesWithWS}>TEST WITH WEBSOCKET</Button>
                <Button onClick={handlePostMessagesWithoutWS}>TEST WITHOUT WEBSOCKET</Button>
            </div>
        </section>
    )
}

export default Kafka;