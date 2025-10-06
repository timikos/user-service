import { classNames } from "shared/lib/classNames/classNames";

import { DBBlockProps } from "./DBBlock.interface";
import cls from './DBBlock.module.scss';

const DBBlock = (props: DBBlockProps) => {
    const { children = <></>, classes = '', title = '' } = props;

    return (
        <div className={classNames(`${cls.block} ${classes}`, {}, [])}>
            {title}
            {children}
        </div>
    )
}

export default DBBlock;