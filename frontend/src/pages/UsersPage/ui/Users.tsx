import { useTranslation } from 'react-i18next';
import { Databases } from '../components/Databases';
import { Kafka } from '../../../widgets/Kafka';

import cls from './Users.module.scss';
import { classNames } from 'shared/lib/classNames/classNames';

const Users = () => {
    const { t } = useTranslation('users');

    return (
        <div className={classNames(cls.container, {}, [])}>
            {t('Сервис пользователей')}
            <Kafka />
            <Databases />
        </div>
    );
};

export default Users;
