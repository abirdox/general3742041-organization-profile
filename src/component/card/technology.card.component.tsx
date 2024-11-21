'use client'

import React from "react";
import { IconButton, Panel} from 'rsuite';
import { CiTrash } from "react-icons/ci";
import { storage_base_path } from "@/utils/config";
import './style.scss'

const TechnologyCard = (props: any) => {

    const { handleOnClickDelete, data: { name, id, avatar_url } } = props

    return (
        <Panel id="card" className="technology-card" bodyFill {...props}>
            <img src={storage_base_path + avatar_url} />
            <IconButton className="card-top-right" appearance="primary" color="red" size="sm" icon={<CiTrash />} onClick={() => handleOnClickDelete(id, avatar_url)} />
            <div className="context-background"></div>
            <p className='card-title'>
                {name ?? 'No name found'}
            </p>
        </Panel>
    )
};

export default TechnologyCard