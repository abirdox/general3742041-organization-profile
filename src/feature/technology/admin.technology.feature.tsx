'use client'

import React, { useEffect, useState } from "react";
import { Form, ButtonToolbar, Button, Grid, Row, Col, IconButton, Uploader, Message, Loader, useToaster, Panel, Placeholder, PanelProps, DatePicker, Text, InputNumber, Input, Modal } from 'rsuite';
import EditIcon from '@rsuite/icons/Edit';
import VisibleIcon from '@rsuite/icons/Visible';
import PlusIcon from '@rsuite/icons/Plus';
import { createTechnologyByUser, fetchAllTechnologies, removeFiles, updateTechnology, deleteTechnology, withPreAndPostExecution } from "@/utils/supabase-apis";
import { useSelector } from "react-redux";
import { RootState } from "@/utils/store";
import { toast } from "react-toastify";
import AvatarIcon from '@rsuite/icons/legacy/Avatar';
import { storage_base_path, supabase } from "@/utils/config";
import ProjectCard from "@/component/card/project.card.component";
import ContentCard from "@/component/card/content.card.component";
import TechnologyCard from "@/component/card/technology.card.component";
import { CiTrash } from "react-icons/ci";


function previewFile(file: any, callback: (value: any) => any) {
    const reader = new FileReader();
    reader.onloadend = () => {
        callback(reader.result);
    };
    reader.readAsDataURL(file);
}

export default function AdminTechnologyFeature() {
    const session = useSelector((state: RootState) => state.auth.session)
    const [loading, setLoading] = useState(true)
    const [edit, setEdit] = useState(false)
    const [create, setCreate] = useState(false)
    const [view, setView] = useState(false)
    const [technologiesData, setTechnologiesData] = useState<any[]>([])
    const [technologyData, setTechnologyData] = useState<any>()

    const [id, setId] = useState('')
    const [name, setName] = useState<any>('')
    const [avatar_url, setAvatarUrl] = useState<any>('')

    const toaster = useToaster();
    const [uploadingAvatarImage, setUploadingAvatarImage] = React.useState(false);
    const [avatarImageFileInfo, setAvatarImageFileInfo] = React.useState(null);

    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const [deleteId, setDeleteId] = useState<string>('')
    const [deleteAvatar, setDeleteAvatar] = useState<string>('')

    const handleOnClickDelete = (id: string, url: string) => {
        setDeleteId(id)
        setDeleteAvatar(url)
        handleOpen()
    }

    const handleOnClickDeleteYes = async () => {
        const tokens = deleteAvatar.split('/')
        await removeFiles([tokens[tokens.length - 1]])
        await deleteTechnology(deleteId)
        setDeleteId('')
        setDeleteAvatar('')
        handleClose()
        toast.success("Deleted Successfully!")
        setCreate(false); setEdit(false); setView(false)
        setAvatarImageFileInfo(null);
        setUploadingAvatarImage(false);
        fetchTechnologies()
    }

    const handleOnClickDeleteCancel = () => {
        setDeleteId('')
        setDeleteAvatar('')
        handleClose()
    }

    useEffect(() => {
        fetchTechnologies()
    }, [])

    const fetchTechnologies = async () => {
        withPreAndPostExecution(async () => {
            fetchAllTechnologies().then((response: any) => {
                const { data, error } = response
                if (data) {
                    let projects = data
                    setTechnologiesData(projects)
                }
                if (error) toast.error(error.message)
                setLoading(false)
            })
        })()
    }

    const saveTechnology = async () => {
        console.log(name, id)
        if (!loading) {
            if (!technologyData?.id) {
                const { data, error } = await createTechnologyByUser({
                    name
                })
                if (!error) {
                    toast.success("Created Successfully!")
                    await fetchTechnologies()
                    setCreate(false); setEdit(false); setView(false)

                    setAvatarImageFileInfo(null);
                    setUploadingAvatarImage(false);
                }
                else toast.error(error.message)
            } else {
                const { data, error } = await updateTechnology({
                    name
                }, technologyData?.id, session)
                if (!error) {
                    toast.success("Updated Successfully!")
                    await fetchTechnologies()
                    setCreate(false); setEdit(false); setView(false)

                    setAvatarImageFileInfo(null);
                    setUploadingAvatarImage(false);
                }
                else toast.error(error.message)
            }
        }
    }

    const setTechnology = (project: any) => {
        setTechnologyData(project)
        setName(project?.name)
        setAvatarUrl(project?.avatar_url)

    }

    const emptyTechnology = () => {
        setTechnologyData(null)
        setName('')
        setAvatarUrl('')
    }

    return (
        <>
            <Grid fluid>
                <Row className="show-grid">
                    <div className="card-container">
                        {
                            technologiesData.length ? technologiesData?.map(project => {
                                return (
                                    <TechnologyCard onClick={() => {
                                        setCreate(false)
                                        setEdit(false)
                                        setView(true)
                                        setTechnology(project)
                                    }} data={project}
                                        handleOnClickDelete={handleOnClickDelete}
                                    />
                                )
                            }) :
                                'No Project added!'
                        }
                    </div>
                </Row>
                <Row className="show-grid">
                    <Col xs={24} sm={12} smPush={0} md={6} mdPush={0} className="col-header">
                        <IconButton appearance="primary" active icon={<PlusIcon />} onClick={() => { setCreate(true); setView(false); setEdit(false); emptyTechnology() }} block>Create</IconButton>
                    </Col>
                    <Col xs={24} sm={12} smPush={0} md={6} mdPush={12} className="col-header">
                        {view && <IconButton appearance="primary" active icon={<EditIcon />} onClick={() => { setCreate(false); setView(false); setEdit(true); technologyData && setTechnology(technologyData) }} block>Edit</IconButton>}
                        {!view && <IconButton appearance="primary" active icon={<VisibleIcon />} onClick={() => { setCreate(false); setView(true); setEdit(false) }} block>View</IconButton>}
                    </Col>
                </Row>
                <Row className="show-grid" hidden={!(create || edit || view)}>
                    <Form fluid>
                        <Col xs={24} className="col-container basic-shadow">
                            <Row className="show-grid">

                                <Col xs={24} sm={12} md={12} lg={12} xl={12} className="col-container">
                                    <Form.Group controlId="profile-picture">
                                        <Form.ControlLabel>Profile Picture</Form.ControlLabel>
                                        <Uploader
                                            fileListVisible={false}
                                            listType="picture"
                                            action="api/file-upload"
                                            data={{
                                                access_token: session?.access_token,
                                                refresh_token: session?.refresh_token
                                            }}
                                            onUpload={file => {
                                                setUploadingAvatarImage(true);
                                                previewFile(file.blobFile, value => {
                                                    setAvatarImageFileInfo(value);
                                                });
                                            }}
                                            onSuccess={async (response, file) => {
                                                setUploadingAvatarImage(false);
                                                // toaster.push(<Message type="success">Uploaded successfully</Message>);
                                                if (!technologyData?.id) {
                                                    const { data, error } = await createTechnologyByUser({
                                                        avatar_url: response.fullPath
                                                    })
                                                    if (!error) {
                                                        toast.success("Contact with profile picture created Successfully!")
                                                        await fetchTechnologies()
                                                        setEdit(false)
                                                        setCreate(false)
                                                        setView(false)
                                                    }
                                                    else {
                                                        toast.error(error.message)
                                                        const tokens = response.fullPath.split('/')
                                                        if (tokens[tokens.length - 1] != technologyData?.avatar_url) await removeFiles([tokens[tokens.length - 1]])

                                                        setAvatarImageFileInfo(null);
                                                        setUploadingAvatarImage(false);
                                                    }
                                                } else {
                                                    const { data, error } = await updateTechnology({
                                                        avatar_url: response.fullPath
                                                    }, technologyData?.id, session)
                                                    if (!error) {
                                                        toast.success("Profile picture updated successfully!")
                                                        const tokens = technologyData?.avatar_url.split('/')
                                                        if (tokens[tokens.length - 1] != technologyData?.avatar_url) await removeFiles([tokens[tokens.length - 1]])
                                                        console.log("removeD: ")
                                                        await fetchTechnologies()
                                                        setEdit(false)
                                                    }
                                                    else {
                                                        toast.error(error.message)
                                                        const tokens = response.fullPath.split('/')
                                                        if (tokens[tokens.length - 1] != technologyData?.avatar_url) await removeFiles([tokens[tokens.length - 1]])
                                                        setAvatarImageFileInfo(null);
                                                        setUploadingAvatarImage(false);

                                                    }
                                                }
                                            }}
                                            onError={(response, file) => {
                                                setAvatarImageFileInfo(null);
                                                setUploadingAvatarImage(false);
                                                toaster.push(<Message type="error">{response.response.message}</Message>);
                                            }}
                                            disabled={view}
                                        >
                                            <button style={{ width: 350, height: 200 }} disabled={!edit}>
                                                {uploadingAvatarImage && <Loader backdrop center />}
                                                {avatarImageFileInfo ? (
                                                    <img src={avatarImageFileInfo} width="100%" height="100%" />
                                                ) : avatar_url ? <img src={storage_base_path + avatar_url} width="100%" height="100%" />
                                                    : (
                                                        <AvatarIcon style={{ fontSize: 80 }} />
                                                    )}
                                            </button>
                                        </Uploader>
                                    </Form.Group>
                                </Col>
                                <Col xs={24} sm={12} md={12} lg={12} xl={12} className="col-container">

                                    <Col xs={24} sm={24} md={24} lg={24} xl={24} className="col-container">
                                        <Form.Group controlId="name">
                                            <Form.ControlLabel>Name</Form.ControlLabel>
                                            <Form.Control name="name" value={create || edit ? name : technologyData?.name ?? ''} onChange={v => setName(v)} disabled={view} />
                                            <Form.HelpText hidden={view}>Required</Form.HelpText>
                                        </Form.Group>
                                    </Col>

                                    {/* <Col xs={24} sm={24} md={24} lg={24} xl={24} className="col-container">
                                        <Form.Group controlId="type">
                                            <Form.ControlLabel>Type</Form.ControlLabel>
                                            <Form.Control name="type" value={create || edit ? type : technologyData?.type ?? ''} onChange={v => setType(v)} disabled={view} />
                                            <Form.HelpText hidden={view}>Required</Form.HelpText>
                                        </Form.Group>
                                    </Col> */}
                                </Col>

                            </Row>


                            {/* <Col xs={24} sm={24} md={24} lg={24} xl={24} className="col-container">
                                <Form.Group controlId="contribution">
                                    <Form.ControlLabel>Contribution</Form.ControlLabel>
                                    <Form.Control name="contribution" value={create || edit ? contribution : technologyData?.contribution ?? ''} onChange={v => setContribution(v)} disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col> */}


                            {/* <Col xs={24} sm={24} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="start_date">
                                    <Form.ControlLabel>Start Date</Form.ControlLabel>
                                    <DatePicker block name="start_date" value={create || edit ? (start_date && new Date(start_date)) : (technologyData?.start_date && new Date(technologyData?.start_date)) ?? null}
                                        onChange={v => {
                                            let value = v ? (v?.getFullYear() + '-' + (v?.getMonth() + 1) + '-' + v?.getDate()) : null
                                            setStartDate(value)
                                        }}
                                        disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={24} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="end_date">
                                    <Form.ControlLabel>End Date</Form.ControlLabel>
                                    <DatePicker block name="end_date" value={create || edit ? (end_date && new Date(end_date)) : (technologyData?.end_date && new Date(technologyData?.end_date)) ?? null}
                                        onChange={v => {
                                            let value = v ? (v?.getFullYear() + '-' + (v?.getMonth() + 1) + '-' + v?.getDate()) : null
                                            setEndDate(value)
                                        }}
                                        disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col> */}


                            {/* <Col xs={24} sm={24} md={24} lg={24} xl={24} className="col-container">
                                <Form.Group controlId="description">
                                    <Form.ControlLabel>Description</Form.ControlLabel>
                                    <Input name="description" as="textarea" rows={8} value={create || edit ? description : technologyData?.description ?? ''} onChange={v => setDescription(v)} disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col> */}

                            {/* <Col xs={24} sm={24} md={24} lg={24} xl={24} className="col-container">
                                <Form.Group controlId="url_one">
                                    <Form.ControlLabel>First URL</Form.ControlLabel>
                                    <Form.Control name="url_one" value={create || edit ? url_one : technologyData?.url_one ?? ''} onChange={v => setUrlOne(v)} disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={24} md={24} lg={24} xl={24} className="col-container">
                                <Form.Group controlId="url_two">
                                    <Form.ControlLabel>Second Url</Form.ControlLabel>
                                    <Form.Control name="url_two" value={create || edit ? url_two : technologyData?.url_two ?? ''} onChange={v => setUrlTwo(v)} disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col> */}
                        </Col>
                    </Form>
                </Row>
                <Row hidden={!edit && !create}>
                    <Col xs={24} className="col-footer">
                        <Form.Group>
                            <ButtonToolbar>
                                <Button appearance="primary" block onClick={saveTechnology}>Submit</Button>
                                <Button appearance="default" onClick={() => { setCreate(false); setEdit(false); setView(false) }} block>Cancel</Button>
                            </ButtonToolbar>
                        </Form.Group>
                    </Col>
                </Row>
            </Grid>

            <Modal role="alertdialog" open={open} onClose={handleOnClickDeleteCancel} size="xs">
                <Modal.Body>
                    <div style={{ display: "flex", flexDirection: "row" }}>
                        <CiTrash style={{ color: 'red', fontSize: 24 }} />
                        Are you sure to delete this technology?
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button onClick={async () => await handleOnClickDeleteYes()} appearance="primary" color="red">
                        Yes
                    </Button>
                    <Button onClick={handleOnClickDeleteCancel} appearance="subtle">
                        Cancel
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}
