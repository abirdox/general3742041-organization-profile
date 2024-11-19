import { useEffect, useState } from "react";
import ParticlesBackground from "@/component/background/particles.background";
import { storage_base_path } from "@/utils/config";
import { Button, Col, Grid, Row } from "rsuite";
import { useDispatch, useSelector } from "react-redux";
import { changeDocumentHeight, changeDocumentWidth } from "../app/redux/slice";
import { RootState } from "@/utils/store";

export default function DefaultContentHomeFeature(props: any) {
    const { contactData } = props
    const [height, setHeight] = useState("100vh");

    const { documentHeight, documentWidth } = useSelector((root: RootState) => root.app)

    useEffect(() => {
        documentWidth >= 768 ? setHeight("100vh") : setHeight("200vh")
    }, [documentWidth, documentHeight])


    return (
        <>
            <div style={{ height: height }}>
                <ParticlesBackground />
                <Grid fluid style={{ position: "absolute", top: "100px" }}>
                    <Row className="show-grid">
                        <Col md={24} lg={18} lgPush={3} style={{ display: documentWidth >= 768 ? "flex" : "contents", alignItems: "center" }} >
                            <Col sm={24} xs={24} mdHidden lgHidden xlHidden xxlHidden className="col-container">
                                <img className="profile-pic" src="/images/TM Content 01.png" alt="Paris" />
                            </Col>
                            <Col sm={24} xs={24} md={14} className="col-container">
                                <p id="tagline">Empowering Innovation, Delivering Excellence.</p>
                                <div className="tags">
                                    <p className="basic-tag">Web Application</p>
                                    <p className="basic-tag">Mobile Application</p>
                                    <p className="basic-tag">Artificial Intelligence</p>
                                </div>
                                <div><a href="/#contact" ><Button appearance="default" className="basic-button">Contact Us</Button></a></div>
                            </Col>
                            <Col xsHidden smHidden md={10} className="col-container">
                                <img className="profile-pic" src={storage_base_path + contactData?.profile_image_url} alt="Paris" />
                            </Col>
                        </Col>
                    </Row>
                </Grid>
            </div>
        </>
    );
}
