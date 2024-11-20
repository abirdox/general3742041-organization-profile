'use client'

import ExperienceCard from "@/component/card/experience.card.component";
import { fetchAllExperiences, fetchAllProjects, fetchExperiencesByUser } from "@/utils/supabase-apis";


import React, { useEffect, useState } from "react";
import { Form, ButtonToolbar, Button, Grid, Row, Col, IconButton, Uploader, Message, Loader, useToaster, Panel, Placeholder, PanelProps, DatePicker, Text, InputNumber, Input } from 'rsuite';
import EditIcon from '@rsuite/icons/Edit';
import VisibleIcon from '@rsuite/icons/Visible';
import PlusIcon from '@rsuite/icons/Plus';
import { createProjectByUser, fetchProjectsByUser, removeFiles, updateProjectByUser } from "@/utils/supabase-apis";
import { useSelector } from "react-redux";
import { RootState } from "@/utils/store";
import { toast } from "react-toastify";
import AvatarIcon from '@rsuite/icons/legacy/Avatar';
import { storage_base_path } from "@/utils/config";
import ProjectCard from "@/component/card/project.card.component";
import { motion, AnimatePresence } from "motion/react"
import HighlightTextComponent from "@/component/text/highlight.text.component";

export default function DefaultProjectFeature() {

    const [loading, setLoading] = useState(true)
    const [projectsData, setProjectsData] = useState<any[]>([])

    useEffect(() => {
        fetchProjects()
    }, [])

    const fetchProjects = async () => {
        fetchAllProjects().then((response) => {
            const { data, error } = response
            if (data) {
                let projects = data
                setProjectsData(projects)
            }
            if (error) toast.error(error.message)
            setLoading(false)
        })
    }

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((currentIndex + 1) % projectsData.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [currentIndex, projectsData.length]);

    const animations = {
        initial: { opacity: 0, x: currentIndex % 2 == 0 ? -100 : 100 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: currentIndex % 2 == 0 ? 100 : -100 },
    };

    return (
        <>
            <div>
                <Grid fluid>
                    <Row className="show-grid">
                        <Col md={24} lg={18} lgPush={3} >
                            <Row className="show-grid">
                                <Col id="info-wrapper" className="col-container">
                                    <span id="title-head">Our</span> <span id="title-tail">Solution</span>
                                </Col>
                            </Row>
                            <Row className="show-grid" >
                                <Col xs={24} sm={24} md={24} lg={12} className="">
                                    <div className="motion-container">
                                        <AnimatePresence mode="wait">
                                            <motion.div
                                                key={currentIndex}
                                                initial={animations.initial}
                                                animate={animations.animate}
                                                exit={animations.exit}
                                                transition={{ duration: 0.5 }}
                                            >
                                                <div>
                                                    <span id="title-head">{projectsData[currentIndex]?.name}</span>
                                                    <p id="details">
                                                        <HighlightTextComponent content={projectsData[currentIndex]?.description} />
                                                    </p>
                                                </div>
                                            </motion.div>
                                        </AnimatePresence>
                                    </div>
                                </Col>
                                <Col xs={24} sm={24} md={24} lg={12} >
                                    <div className="image-frame">
                                        <AnimatePresence>
                                            <motion.img
                                                key={projectsData[currentIndex]?.avatar_url}
                                                src={storage_base_path + projectsData[currentIndex]?.avatar_url}
                                                alt="Slideshow Image"
                                                initial={{ opacity: 0, scale: 0.5 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.5 }}
                                                transition={{ duration: 1.5 }}
                                                className="motion-image"
                                            />
                                        </AnimatePresence>
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                </Grid>
            </div>
        </>
    );
}
