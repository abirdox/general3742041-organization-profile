'use client'

import { useState } from 'react';
import { Grid, Row, Col, Navbar, Nav, Dropdown, ButtonToolbar } from 'rsuite';
import HomeIcon from '@rsuite/icons/legacy/Home';
import CogIcon from '@rsuite/icons/legacy/Cog';
import { changeAuthorized, updateSession } from '@/feature/auth/redux/slice';
import { useDispatch } from 'react-redux';
import { supabase } from '@/utils/config';

export default function AdminHeaderNavigationComponent() {

    const dispatch = useDispatch();
    const [activeKey, setActiveKey] = useState(null);

    return (
        <>
            <Grid fluid>
                <Row className="show-grid">
                    <Col smHidden xsHidden>
                        <Navbar appearance="default" className="default-view-navbar">
                            <Col md={24} lg={18} lgPush={3}>
                                <Navbar.Brand href="/">Tech Manzuman</Navbar.Brand>
                                <Nav onSelect={setActiveKey} activeKey={activeKey} pullRight>
                                    <a href="#dashboard"><Nav.Item eventKey="0" href="#dashboard">Dashboard</Nav.Item></a>

                                    <Nav.Menu title="Organization">
                                        {/* <a href="#experience"><Nav.Item eventKey="1" href="#experience">Experience</Nav.Item></a> */}
                                        {/* <a href="#service"><Nav.Item eventKey="2" href="#service">Service</Nav.Item></a> */}
                                        <a href="#technology"><Nav.Item eventKey="2" href="#technology">Technology</Nav.Item></a>
                                        <a href="#project"><Nav.Item eventKey="3" href="#project">Solutions</Nav.Item></a>
                                        {/* <a href="#content"><Nav.Item eventKey="4" href="#content">Content</Nav.Item></a> */}
                                        <a href="#contact"><Nav.Item eventKey="5" href="#contact">Contact</Nav.Item></a>
                                    </Nav.Menu>

                                    {/* <Nav.Menu title="Essential">
                                        <a href="#platform"><Nav.Item eventKey="6" href="#platform">Platform</Nav.Item></a>
                                        <a href="#skill"><Nav.Item eventKey="7" href="#skill">Skill</Nav.Item></a>
                                        <a href="#skill-type"><Nav.Item eventKey="8" href="#skill-type">Skill Type</Nav.Item></a>
                                        <a href="#stack"><Nav.Item eventKey="9" href="#stack">Stack</Nav.Item></a>
                                    </Nav.Menu> */}

                                    <Nav.Menu title="Tech Manzuman">
                                        <a href="/signin"><Nav.Item eventKey="10" href="/signin" onClick={async () => { await supabase.auth.signOut(); dispatch(changeAuthorized(false)); dispatch(updateSession(undefined)) }}>Logout</Nav.Item></a>
                                    </Nav.Menu>
                                </Nav>
                            </Col>
                        </Navbar>
                    </Col>
                    <Col xxlHidden xlHidden lgHidden mdHidden xsHidden>
                        <Navbar appearance="default" className="default-view-navbar">
                            <Navbar.Brand href="/">About Me</Navbar.Brand>
                            <Nav onSelect={setActiveKey} activeKey={activeKey} pullRight>
                                <Nav.Menu title="Navigation" placement='leftStart'>
                                    <a href="#dashboard"><Nav.Item eventKey="0" href="#dashboard">Dashboard</Nav.Item></a>

                                    <Nav.Menu title="Organization">
                                        {/* <a href="#experience"><Nav.Item eventKey="1" href="#experience">Experience</Nav.Item></a> */}
                                        {/* <a href="#service"><Nav.Item eventKey="2" href="#service">Service</Nav.Item></a> */}
                                        <a href="#technology"><Nav.Item eventKey="2" href="#technology">Technology</Nav.Item></a>
                                        <a href="#project"><Nav.Item eventKey="3" href="#project">Solutions</Nav.Item></a>
                                        {/* <a href="#content"><Nav.Item eventKey="4" href="#content">Content</Nav.Item></a> */}
                                        <a href="#contact"><Nav.Item eventKey="5" href="#contact">Contact</Nav.Item></a>
                                    </Nav.Menu>

                                    {/* <Nav.Menu title="Essential">
                                        <a href="#platform"><Nav.Item eventKey="6" href="#platform">Platform</Nav.Item></a>
                                        <a href="#skill"><Nav.Item eventKey="7" href="#skill">Skill</Nav.Item></a>
                                        <a href="#skill-type"><Nav.Item eventKey="8" href="#skill-type">Skill Type</Nav.Item></a>
                                        <a href="#stack"><Nav.Item eventKey="9" href="#stack">Stack</Nav.Item></a>
                                    </Nav.Menu> */}

                                    <Nav.Menu title="Tech Manzuman">
                                        <a href="/signin"><Nav.Item eventKey="10" href="/signin" onClick={async () => { await supabase.auth.signOut();  dispatch(changeAuthorized(false)); dispatch(updateSession(undefined)) }}>Logout</Nav.Item></a>
                                    </Nav.Menu>
                                </Nav.Menu>
                            </Nav>
                        </Navbar>
                    </Col>
                    <Col xxlHidden xlHidden lgHidden mdHidden smHidden>
                        <Navbar appearance="default" className="default-view-navbar">
                            <Nav onSelect={setActiveKey} activeKey={activeKey}>
                                <Nav.Menu title="Navigation">
                                    <a href="#dashboard"><Nav.Item eventKey="0" href="#dashboard">Dashboard</Nav.Item></a>

                                    <Nav.Menu title="Organization">
                                        {/* <a href="#experience"><Nav.Item eventKey="1" href="#experience">Experience</Nav.Item></a> */}
                                        {/* <a href="#service"><Nav.Item eventKey="2" href="#service">Service</Nav.Item></a> */}
                                        <a href="#technology"><Nav.Item eventKey="2" href="#technology">Technology</Nav.Item></a>
                                        <a href="#project"><Nav.Item eventKey="3" href="#project">Solutions</Nav.Item></a>
                                        {/* <a href="#content"><Nav.Item eventKey="4" href="#content">Content</Nav.Item></a> */}
                                        <a href="#contact"><Nav.Item eventKey="5" href="#contact">Contact</Nav.Item></a>
                                    </Nav.Menu>

                                    {/* <Nav.Menu title="Essential">
                                        <a href="#platform"><Nav.Item eventKey="6" href="#platform">Platform</Nav.Item></a>
                                        <a href="#skill"><Nav.Item eventKey="7" href="#skill">Skill</Nav.Item></a>
                                        <a href="#skill-type"><Nav.Item eventKey="8" href="#skill-type">Skill Type</Nav.Item></a>
                                        <a href="#stack"><Nav.Item eventKey="9" href="#stack">Stack</Nav.Item></a>
                                    </Nav.Menu> */}

                                    <Nav.Menu title="Tech Manzuman">
                                        <a href="/signin"><Nav.Item eventKey="10" href="/signin" onClick={async () => { await supabase.auth.signOut();  dispatch(changeAuthorized(false)); dispatch(updateSession(undefined)) }}>Logout</Nav.Item></a>
                                    </Nav.Menu>
                                </Nav.Menu>
                            </Nav>
                        </Navbar>
                    </Col>
                </Row>
            </Grid>
        </>
    );
}
