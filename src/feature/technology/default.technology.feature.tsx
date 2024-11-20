'use client'

import { useEffect, useState } from "react";
import { storage_base_path } from "@/utils/config";
import { Col, Grid, Row } from "rsuite";
import Marquee from "react-fast-marquee";
import { fetchAllTechnologies } from "@/utils/supabase-apis";
import { toast } from "react-toastify";

export default function DefaultTechnologyFeature(props: any) {
    const { contactData } = props

    const [loading, setLoading] = useState(true)
    const [technologiesData, setTechnologiesData] = useState<any[]>([])

    useEffect(() => {
        fetchTechnology()
    }, [])

    const fetchTechnology = async () => {
        fetchAllTechnologies().then((response) => {
            const { data, error } = response
            if (data) {
                let technology = data
                setTechnologiesData(technology)
            }
            if (error) toast.error(error.message)
            setLoading(false)
        })
    }

    return (
        <>
            <Grid fluid>
                <Row className="show-grid">
                    <Col md={24} lg={18} lgPush={3} >
                        {/* <span id="title-tail">Technology</span> <span id="title-head">We Use</span> */}
                        {/* <div className="technology-tape-container">
                            <div className="technology-tape"> */}
                        <Marquee gradient={false} speed={150}>
                            {
                                technologiesData?.map((tech, index) => (
                                    <img className="technology-image" key={index} src={storage_base_path + tech?.avatar_url} />
                                ))
                            }
                        </Marquee>
                        {/* </div>
                        </div> */}
                    </Col>
                </Row>
            </Grid>
        </>
    );
}
