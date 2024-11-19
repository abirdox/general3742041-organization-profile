'use client'

import { Grid, Row, Col, FlexboxGrid, Divider, Dropdown, ButtonToolbar, Popover, IconButton, Whisper } from 'rsuite';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagramSquare, FaYoutube, FaMedium } from "react-icons/fa";
import { IoMdColorPalette } from "react-icons/io";
import { MdModeNight } from "react-icons/md";
import { useDispatch, useSelector, } from 'react-redux';
import { changeColorScheme, changeLanguage, changeTheme, languageArray } from '@/feature/app/redux/slice';
import { colorSchemaArray } from '@/feature/app/redux/slice';
import { RootState } from '@/utils/store';
import { convertToTitleCase } from '@/utils/common';
import { GrLanguage } from "react-icons/gr";

const renderMenu = ({ onClose, left, top, className }: any, ref: any) => {
    const handleSelect = (eventKey: any) => {
        onClose();
        console.log(eventKey);
        dispatch(changeColorScheme(colorSchemaArray[eventKey]))
    };

    const dispatch = useDispatch()

    return (
        <Popover ref={ref} className={className} style={{ left, top }} full>
            <Dropdown.Menu onSelect={handleSelect}>
                {colorSchemaArray.map((colorScheme, index) => <Dropdown.Item eventKey={index}>{convertToTitleCase(colorScheme)}</Dropdown.Item>)}
            </Dropdown.Menu>
        </Popover>
    );
};


const renderLanguageMenu = ({ onClose, left, top, className }: any, ref: any) => {
    const handleSelect = (eventKey: any) => {
        onClose();
        console.log(eventKey);
        dispatch(changeLanguage(languageArray[eventKey]))
    };

    const dispatch = useDispatch()

    return (
        <Popover ref={ref} className={className} style={{ left, top }} full>
            <Dropdown.Menu onSelect={handleSelect}>
                {languageArray.map((colorScheme, index) => <Dropdown.Item eventKey={index}>{convertToTitleCase(colorScheme)}</Dropdown.Item>)}
            </Dropdown.Menu>
        </Popover>
    );
};

export default function DefaultAppFooterComponent(props: any) {
    const { contactData } = props
    const colorScheme = useSelector((state: RootState) => state.app.colorScheme)
    const theme = useSelector((state: RootState) => state.app.theme)

    const dispatch = useDispatch()
    return (
        <>
            <FlexboxGrid justify='center'>
                <Grid fluid>
                    <Row>
                        <Col xs={24}>
                            <Col xs={12}>
                                <a href={contactData?.facebook} target="_blank"><IconButton appearance='ghost' color={theme == 'dark' ? 'red' : 'green'} icon={<FaFacebook size={20} />} /></a>
                            </Col>
                            {/* <Col xs={4}>
                                <a href={contactData?.x} target="_blank"><IconButton appearance='ghost' color={theme == 'dark' ? 'red' : 'green'} icon={<FaTwitter size={20} />} /></a>
                            </Col>
                            <Col xs={4}>
                                <a href={contactData?.linkedin} target="_blank"><IconButton appearance='ghost' color={theme == 'dark' ? 'red' : 'green'} icon={<FaLinkedin size={20} />} /></a>
                            </Col>
                            <Col xs={4}>
                                <a href={contactData?.instagram} target="_blank"><IconButton appearance='ghost' color={theme == 'dark' ? 'red' : 'green'} icon={<FaInstagramSquare size={20} />} /></a>
                            </Col> */}
                            <Col xs={12}>
                                <a href={contactData?.youtube} target="_blank"><IconButton appearance='ghost' color={theme == 'dark' ? 'red' : 'green'} icon={<FaYoutube size={20} />} /></a>
                            </Col>
                            {/* <Col xs={4}>
                                <a href={contactData?.medium} target="_blank"><IconButton appearance='ghost' color={theme == 'dark' ? 'red' : 'green'} icon={<FaMedium size={20} />} /></a>
                            </Col> */}
                        </Col>
                    </Row>
                </Grid>
            </FlexboxGrid>
            <FlexboxGrid justify='end'>
                <Row>
                    <IconButton appearance={theme == 'dark' ? 'ghost' : 'primary'} color={theme == 'dark' ? 'red' : 'green'} onClick={() => { dispatch(changeTheme(theme == 'dark' ? 'light' : 'dark')) }} icon={<MdModeNight size={20} />} />&nbsp;
                    {/* <Whisper placement="topEnd" trigger="click" speaker={renderMenu}>
                        <IconButton appearance={theme == 'dark' ? 'ghost' : 'primary'} color={theme == 'dark' ? 'red' : 'green'} icon={<IoMdColorPalette size={20} />} />
                    </Whisper>&nbsp;
                    <Whisper placement="topEnd" trigger="click" speaker={renderLanguageMenu}>
                        <IconButton appearance={theme == 'dark' ? 'ghost' : 'primary'} color={theme == 'dark' ? 'red' : 'green'} icon={<GrLanguage size={20} />} />
                    </Whisper> */}
                </Row>
            </FlexboxGrid>
        </>
    );
}
