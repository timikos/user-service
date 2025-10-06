import { useState } from 'react';

import { Postgres } from 'widgets/Postgres';
import { Redis } from 'widgets/Redis';
import { Mongo } from 'widgets/Mongo';
import { DBWrapper } from 'shared/components/DBWrapper';

import { classNames } from 'shared/lib/classNames/classNames';

import { DB_NAMES } from '../models/constants';
import cls from './Databases.module.scss';

const Databases = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    
    return (
        <div className={classNames(cls.container, {}, [])}>
            <h2>DB</h2>
            <DBWrapper title={DB_NAMES.POSTGRES}>
                <Postgres isLoading={isLoading} setIsLoading={setIsLoading} />
            </DBWrapper>
            <DBWrapper title={DB_NAMES.REDIS}>
                <Redis isLoading={isLoading} setIsLoading={setIsLoading} />
            </DBWrapper>
            <DBWrapper title={DB_NAMES.MONGO}>
                <Mongo isLoading={isLoading} setIsLoading={setIsLoading}/>
            </DBWrapper>
        </div>
    )
}

export default Databases;