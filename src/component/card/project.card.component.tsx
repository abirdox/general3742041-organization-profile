'use client'

import React from "react";
import { Row, Col, IconButton, Panel } from 'rsuite';
import { MdCategory } from "react-icons/md";
import { storage_base_path } from "@/utils/config";
import { CiTrash } from "react-icons/ci";
import './style.scss'

const ProjectCard = (props: any) => {

    const { handleOnClickDelete, data: { id, name, avatar_url, type } } = props

    return (
        <Panel id="card" className="project-card" bodyFill {...props}>
            <img src={storage_base_path + avatar_url} />
            <IconButton className="card-top-right" appearance="primary" color="red" size="sm" icon={<CiTrash />} onClick={() => handleOnClickDelete(id, avatar_url)} />
            <div className="context-background"></div>
            <p className='card-title'>
                {name ?? 'No name found'}
            </p>
            <Row className='context'>
                <Col xs={4}><p title="Project type."><MdCategory /></p></Col>
                <Col xs={20}>{type ?? 'Found no type'}</Col>
            </Row>
        </Panel>
    )
};

export default ProjectCard
