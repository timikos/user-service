import { classNames } from 'shared/lib/classNames/classNames';
import { updateUserPostgres, deleteUserPostgres } from 'shared/api/users';

import cls from './UserElement.module.scss';

const UserElement = (props: any) => {
    const { element, setIsLoading } = props;

    const body = {
        username: element.username,
        age: element.age
    }

    const handleClickEdit = () => {
        updateUserPostgres(element.id, body, setIsLoading)
    }

    const handleClickDelete = () => {
        deleteUserPostgres(element.id, setIsLoading)
    }

    return (
         <li className={classNames(cls.container, {}, [])}>
            {element.username} - {element.age}
            <div onClick={handleClickEdit}>EDIT</div>
            <div onClick={handleClickDelete}>X</div>
         </li>      
    )
}

export default UserElement;