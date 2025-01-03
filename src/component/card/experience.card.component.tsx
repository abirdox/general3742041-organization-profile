'use client'

import React from "react";
import { Row, Col, Panel } from 'rsuite';
// import EditIcon from '@rsuite/icons/Edit';
// import VisibleIcon from '@rsuite/icons/Visible';
// import PlusIcon from '@rsuite/icons/Plus';
import MemberIcon from '@rsuite/icons/Member';
// import CalendarIcon from '@rsuite/icons/Calendar';
import PageEndIcon from '@rsuite/icons/PageEnd';
import PageTopIcon from '@rsuite/icons/PageTop';

const ExperienceCard = (props: any) => {

    return (
        <Panel {...props} bordered header={props?.data?.platform} id="card-view">
            <hr />
            <div>
                <Row className='main-info'>
                    <Col><MemberIcon color="green" /></Col>
                    <Col>{props?.data?.designation}</Col>
                </Row>
                <Row className='sub-info'>
                    <Col><PageEndIcon color="red" /></Col>
                    <Col>{props?.data?.start_date}</Col>
                </Row>
                <Row className='sub-info' >
                    <Col><PageTopIcon color="red" /></Col>
                    <Col>{props?.data?.end_date ?? 'Continuing'}</Col>
                </Row>
            </div>
        </Panel>
    )
};

export default ExperienceCard