'use client'

import { RootState } from "@/utils/store";
import { createMessage } from "@/utils/supabase-apis";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Col, Grid, Row, Form, ButtonToolbar, Button, Input } from "rsuite";

// const Textarea = React.forwardRef((props, ref: any) => <Input {...props} rows={5} as="textarea" ref={ref} />);

export default function DefaultContactFeature(props: any) {
    const { contactData } = props

    const [loading, setLoading] = useState(true)
    const [contact, setContact] = useState("")
    const [name, setName] = useState("")
    const [message, setMessage] = useState("")

    const onSubmit = () => {
        if (contact !== "" && name !== "" && message !== "") {
            sendMessage()
        } else {
            toast.error("Please fill up form!")
        }
    }

    const sendMessage = async () => {
        createMessage({contact, name, message}).then((response) => {
            const { error, status } = response
            if (status==201) {
                setContact("")
                setName("")
                setMessage("")
                toast.success("Your message send successfully!")
            }
            if (error) toast.error(error.message)
            setLoading(false)
        })
    }

    return (
        <>
            <div>
                <Grid fluid>
                    <Row className="show-grid">
                        <Col md={24} lg={18} lgPush={3} >
                            <Row className="show-grid">
                                <Col id="info-wrapper" className="col-container">
                                    <span id="title-head">Contact</span> <span id="title-tail">Us</span>
                                    {/* <p id="details">
                                        Feel free to reach out to me for any assistance, inquiries, or professional and personal project needs. I'm always open to connecting, whether it's for collaboration, hiring, consulting, or simply to
                                        <span className="text-highlight-full"> help</span> with any questions you might have. I'm here to contribute my expertise and support you in achieving your goals.
                                    </p> */}
                                </Col>
                            </Row>
                            <Row className="show-grid">
                                <Col xs={24} mdHidden lgHidden xlHidden xxlHidden className="col-container">
                                    <Form fluid>
                                        <Form.Group controlId="email">
                                            <Form.ControlLabel>Email / Phone / What's App</Form.ControlLabel>
                                            <Form.Control name="email" type="email" value={contact} onChange={setContact} />
                                            <Form.HelpText tooltip>Contact is required</Form.HelpText>
                                        </Form.Group>
                                        <Form.Group controlId="name">
                                            <Form.ControlLabel>Name</Form.ControlLabel>
                                            <Form.Control name="name" value={name} onChange={setName} />
                                            {/* <Form.HelpText tooltip>Name is required</Form.HelpText> */}
                                        </Form.Group>
                                        <Form.Group controlId="textarea">
                                            <Form.ControlLabel>Message</Form.ControlLabel>
                                            {/* <Form.Control name="textarea" accepter={Textarea} /> */}
                                            <Input name="textarea" rows={5} as="textarea" value={message} onChange={setMessage} />
                                        </Form.Group>
                                        <Form.Group>
                                            <ButtonToolbar>
                                                <Button className="contact-button" appearance="primary" block onClick={onSubmit}>Send</Button>
                                            </ButtonToolbar>
                                        </Form.Group>
                                    </Form>
                                </Col>
                                <Col xs={24} md={12} className="col-container">
                                    <div id="contact-wrapper">
                                        <table>
                                            <tbody>
                                                <tr>
                                                    <td className="info-title">Address _ </td>
                                                    <td className="info"> {contactData?.second_address}, {contactData?.first_address}</td>
                                                </tr>
                                                <tr>
                                                    <td className="info-title">Phone _ </td>
                                                    <td className="info"> {contactData?.phone?.slice(0, 3)} {contactData?.phone?.slice(3, 9)} {contactData?.phone?.slice(9, 14)}</td>
                                                </tr>
                                                <tr>
                                                    <td className="info-title">E mail _ </td>
                                                    <td className="info"> {contactData?.email}</td>
                                                </tr>
                                                {/* <tr>
                                                    <td className="info-title">Website _ </td>
                                                    <td className="info"> {contactData?.website}</td>
                                                </tr> */}
                                            </tbody>
                                        </table>
                                    </div>
                                </Col>
                                <Col xsHidden smHidden md={12} className="col-container">
                                    <Form fluid>
                                        <Form.Group controlId="email">
                                            <Form.ControlLabel>Email / Phone / What's App</Form.ControlLabel>
                                            <Form.Control name="email" type="email" value={contact} onChange={setContact} />
                                            <Form.HelpText tooltip>Contact is required</Form.HelpText>
                                        </Form.Group>
                                        <Form.Group controlId="name">
                                            <Form.ControlLabel>Name</Form.ControlLabel>
                                            <Form.Control name="name" value={name} onChange={setName} />
                                            {/* <Form.HelpText tooltip>Name is required</Form.HelpText> */}
                                        </Form.Group>
                                        <Form.Group controlId="textarea">
                                            <Form.ControlLabel>Message</Form.ControlLabel>
                                            {/* <Form.Control name="textarea" accepter={Textarea} /> */}
                                            <Input name="textarea" rows={5} as="textarea" value={message} onChange={setMessage} />
                                        </Form.Group>
                                        <Form.Group>
                                            <ButtonToolbar>
                                                <Button className="contact-button" appearance="primary" block onClick={onSubmit}>Send</Button>
                                            </ButtonToolbar>
                                        </Form.Group>
                                    </Form>
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                </Grid>
            </div>
        </>
    );
}
