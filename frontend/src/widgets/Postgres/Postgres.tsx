import { ChangeEvent, useEffect, useState } from "react";

import { UserElement } from "shared/components/UserElement";

import { addUserPostgres, deleteAllUsersPostgres, getUsersPostgres } from "shared/api/users";
import { DBBlock } from "shared/components/DBBlock";
import { DBWidgetProps, User } from "shared/types/interfaces";
import { Button } from "shared/ui/Button/Button";

const Postgres = (props: DBWidgetProps) => {
    const { isLoading, setIsLoading } = props;

    const [users, setUsers] = useState<User[]>([]);
    const [username, setUsername] = useState<string>('');
    const [age, setAge] = useState<number>(0);

    useEffect(() => {
        if (!isLoading) {
            getUsersPostgres().then(res => setUsers(res)).catch(e => console.log(e))
        }
    }, [])

    const changeName = (e: ChangeEvent<HTMLInputElement>) => {
        setUsername(e.target.value)
    }
    
    const changeAge = (e: ChangeEvent<HTMLInputElement>) => {
        setAge(+e.target.value)
    }

    const handleAddUser = () => {
        addUserPostgres({
            username,
            age
        }, setIsLoading);
        setUsername('');
    }

     const handleDeleteAllUsers = () => {
        deleteAllUsersPostgres(setIsLoading)
    }
        
    const userList = () => {
        if (!users) {
            return (
                <p>ERROR</p>
            )
        }
        if (users.length > 0) {
            return (
                <ul>
                    {users.map((elem) => <UserElement key={elem.id} element={elem} setIsLoading={setIsLoading} />)}
                </ul>
            )
        }
        return <p>Нет пользователей</p>
    }

    return (
        <>
            <DBBlock>
                <div>
                    <p>Имя</p>
                    <input value={username} onChange={changeName} />
                </div>
                <div>
                    <p>Возраст</p>
                    <input value={age} onChange={changeAge} />
                </div>
                
                <Button onClick={handleAddUser}>Добавить пользователя</Button>
            </DBBlock>
               
            <DBBlock title='Список'>
                {userList()}
            </DBBlock>
           
            <Button onClick={handleDeleteAllUsers}>Очистить список</Button>
        </>
    )
}

export default Postgres;