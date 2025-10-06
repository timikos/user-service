import { ChangeEvent, useEffect, useState } from "react";

import { DBBlock } from "shared/components/DBBlock";
import { addUrlMongo, deleteAllUrlsMongo, getListMongo } from "shared/api/users";
import { DBWidgetProps } from "shared/types/interfaces";
import { Button } from "shared/ui/Button/Button";

import { MongoList } from "./Mongo.interface";
import cls from './Mongo.module.scss';

const Mongo = (props: DBWidgetProps) => {
    const { isLoading, setIsLoading } = props;
    
    const [urls, setUrls] = useState<MongoList[]>([]);
    const [url, setUrl] = useState<string>('');
    
    useEffect(() => {
        if (!isLoading) {
            getListMongo().then(res => setUrls(res)).catch(e => console.log(e))
        }
      
    }, [isLoading])

    const changeUrl = (e: ChangeEvent<HTMLInputElement>) => {
        setUrl(e.target.value)
    }
    
    const handleAddUrlMongo = () => {
        addUrlMongo({
            url
        }, setIsLoading);
        setUrl('');
    }


    const handleDeleteAllUrlsMongo = () => {
        deleteAllUrlsMongo(setIsLoading)
    }

    const urlList = () => {
        if (!urls) {
            return (
                <p>ERROR</p>
            )
        }
        if (urls.length > 0) {
            return (
                <ul>
                    {urls.map((elem) => <img key={elem.id} className={cls.img} src={elem.url} alt={elem.id} />)}
                </ul>
            )
        }
        return <p>Картинок нет</p>
    }

    return (
         <>
            <DBBlock classes={cls.input} title='Ввод URL картинки'>
                <input value={url} onChange={changeUrl} />
                <Button onClick={handleAddUrlMongo}>Добавить URL</Button>
            </DBBlock>
            <DBBlock title='Список'>
                {urlList()}
            </DBBlock>
            
            <Button onClick={handleDeleteAllUrlsMongo}>Очистить список</Button>
        </>
    )
}

export default Mongo;