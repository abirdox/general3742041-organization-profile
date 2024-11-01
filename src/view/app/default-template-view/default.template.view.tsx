'use client'

import { Container, Header, Content, Footer } from 'rsuite';
import './style.scss'
import DefaultAppHeaderNavigationComponent from '@/component/header/default.app-header-navigation.component';
import DefaultContentHomeFeature from '@/feature/home/default.home.feature';
import DefaultServiceFeature from '@/feature/service/default.service.feature';
import DefaultAboutFeature from '@/feature/about/default.about.feature';
import { useState } from 'react';
import DefaultProjectFeature from '@/feature/project/default.project.feature';
import DefaultContentFeature from '@/feature/content/default.content.feature';
import DefaultContactFeature from '@/feature/contact/default.contact.feature';
import DefaultAppFooterComponent from '@/component/footer/default.app-footer-navigation.component';

export default function DefaultTemplateView() {

    const [contactData, setContactData] = useState<any>({})

    return (
        <>
            <Container className='default-template-view'>
                <Header className="default-template-view-header">
                    <DefaultAppHeaderNavigationComponent />
                </Header>
                <Content className='default-template-view-content'>
                    <div id="home">
                        <DefaultContentHomeFeature contactData={contactData} />
                    </div>
                    <div id="about">
                        <DefaultAboutFeature contactData={contactData} />
                    </div>
                    <div id="service">
                        <DefaultServiceFeature />
                    </div>
                    <div id="project">
                        <DefaultProjectFeature />
                    </div>
                    
                    <div id="content">
                        <DefaultContentFeature />
                    </div>
                    <div id="contact">
                        <DefaultContactFeature contactData={contactData} />
                    </div>
                </Content>
                <Footer id="default-template-view-footer">
                    <DefaultAppFooterComponent contactData={contactData} />
                </Footer>
            </Container>
        </>
    )
}