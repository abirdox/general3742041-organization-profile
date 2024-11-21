'use client'

import { useEffect, useState } from 'react';
import { Container, Header, Content, Footer } from 'rsuite';
import AdminDashboardFeature from '@/feature/dashboard/admin.dashboard.feature';
import AdminTechnologyFeature from '@/feature/technology/admin.technology.feature';
import AdminProjectFeature from '@/feature/project/admin.project.feature';
import AdminContactFeature from '@/feature/contact/admin.contact.feature';
import AdminHeaderNavigationFeature from "@/component/header/admin-header-navigation.component";
import './style.scss'

const ContentView = () => {
    const [hash, setHash] = useState('')
    window.addEventListener("hashchange", () => {
        setHash(window.location.hash)
    });
    useEffect(() => {
        setHash(window.location.hash)
    }, [window.location.hash])
    if (hash == '') return <div id="dashboard"><AdminDashboardFeature /></div>
    else if (hash == '#dashboard') return <div id="dashboard"><AdminDashboardFeature /></div>
    // else if (hash == '#service') return <div id="service"><AdminServiceFeature /></div>
    else if (hash == '#technology') return <div id="technology"><AdminTechnologyFeature /></div>
    // else if (hash == '#experience') return <div id="experience"><AdminExperienceFeature /></div>
    else if (hash == '#project') return <div id="project"><AdminProjectFeature /></div>
    // else if (hash == '#content') return <div id="content"><AdminContentFeature /></div>
    else if (hash == '#contact') return <div id="contact"><AdminContactFeature /></div>
    // else if (hash == '#platform') return <div id="platform"><AdminDashboardFeature /></div>
    // else if (hash == '#skill') return <div id="skill"><AdminDashboardFeature /></div>
    // else if (hash == '#skill-type') return <div id="skill-type"><AdminDashboardFeature /></div>
    // else if (hash == '#stack') return <div id="stack"><AdminDashboardFeature /></div>
    else return <AdminDashboardFeature />
}

export default function DefaultTemplateView() {

    return (
        <>
            <Container className='default-template-view'>
                <Header className="default-template-view-header">
                    <AdminHeaderNavigationFeature />
                </Header>
                <Content className='default-template-view-content'>
                    <ContentView />
                </Content>
            </Container>
        </>
    )
}
