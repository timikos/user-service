import { classNames } from "shared/lib/classNames/classNames";

import { DBWrapperProps } from "./DBWrapper.interface";
import cls from './DBWrapper.module.scss';

const DBWrapper = (props: DBWrapperProps) => {
    const { title, children } = props;

    return (
        <div className={classNames(cls.container, {}, [])}>
            <h3>{title}</h3>
            {children}
        </div>
    )
}

export default DBWrapper;