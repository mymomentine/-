import React from "react";
import {
  FaGraduationCap,
  FaGithub,
  FaMicrophone,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

import profileImage from "../images/me.png";
import cat from "../images/cat.gif";
import bear from "../images/bear.png";

const About = () => {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        margin: "0 auto",
        maxWidth: "800px",
        padding: "0 20px",
        fontFamily: "Nunito Sans, sans-serif",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
        backgroundColor: "white",
        minHeight: "80vh",
        marginTop: "30px",
      }}
    >
      <Helmet>
        <meta name="robots" content="nosnippet" />
      </Helmet>

      <style>
        {`
          @media (max-width: 767px) {
            .container {
              flex-direction: column;
              align-items: flex-start;
              text-align: left;
            }

            .container img {
              width: 100%;
              margin-bottom: 20px;
              margin-right: 0;
            }

            .icon-wrapper {
              justify-content: flex-start;
              margin-top: 2em;
            }

            .copy-right {
              margin-top: 20px;
              margin-bottom: 2em;
              position: static;
            }
          }

          @media (min-width: 768px) {
            .container h1 {
              margin-top: -5em;
            }
          }

          .icon-wrapper a {
            color: #787878;
            margin: 5px;
            transition: color 0.3s ease-in-out;
          }

          .icon-wrapper a:hover {
            color: #e85d4e;
          }

          .coral-link {
            color: #e85d4e;
            transition: color 0.3s ease-in-out;
          }

          .coral-link:hover,
          .coral-link:active {
            color: #7C7C7C;
          }

          /* Stop iOS Safari from resizing text in landscape */
          html {
            -webkit-text-size-adjust: 100%;
            text-size-adjust: 100%;
          }

          /* Tooltip wrapper must not change font sizing */
          .tooltip {
            position: relative;
            display: inline; /* IMPORTANT: avoids weird iOS sizing */
            cursor: pointer;
            font-size: inherit;
            line-height: inherit;
          }

          .tooltip a {
            font-size: inherit;
            line-height: inherit;
          }

          .tooltip .tooltiptext {
            visibility: hidden;
            width: 200px;
            background-color: white;
            color: #7C7C7C;
            text-align: center;
            border-radius: 6px;
            padding: 5px 10px;
            position: absolute;
            z-index: 1;
            bottom: 125%;
            left: 50%;
            margin-left: -100px;
            box-shadow: 0px 0px 6px 0px rgba(0, 0, 0, 0.2);
            font-size: 10px;
          }

          .tooltip .tooltiptext::after {
            content: "";
            position: absolute;
            top: 100%;
            left: 50%;
            margin-left: -5px;
            border-width: 5px;
            border-style: solid;
            border-color: white transparent transparent transparent;
          }

          .tooltip:hover .tooltiptext {
            visibility: visible;
          }
        `}
      </style>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "center",
          width: "100%",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-start",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              width: "150px",
              height: "150px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              overflow: "hidden",
              borderRadius: "50%",
              marginRight: "20px",
            }}
          >
            <img
              src={profileImage}
              alt="Profile picture of Yumeng Ma, wearing a graduation gown that's not hers."
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "50%",
              }}
            />
          </div>
        </div>

        <div>
          <div
            style={{
              fontSize: "20px",
              fontWeight: "300",
              color: "#7C7C7C",
              lineHeight: "1.4",
              marginTop: "1vh",
              marginBottom: "0",
            }}
          >
            <div style={{ fontWeight: "bold", marginBottom: "10px" }}>
              <span style={{ fontWeight: "bold", marginRight: "10px" }}>
                yumeng ma
              </span>
              <span style={{ fontWeight: "normal" }}>马雨萌</span> 🌱
            </div>
            <div style={{ fontSize: "16px", marginBottom: "10px" }}>
              PhD Student in CSE
            </div>
            <div style={{ fontSize: "16px" }}>University of Washington</div>
          </div>

          <div
            className="icon-wrapper"
            style={{ display: "flex", alignItems: "center", marginTop: "10px" }}
          >
            <a href="mailto:yumengma@uw.edu" aria-label="Send an email to Yumeng">
              <MdEmail size={18} />
            </a>
            <a
              href="https://github.com/momentine"
              target="_self"
              rel="noopener noreferrer"
              aria-label="Visit Yumeng's GitHub profile"
            >
              <FaGithub size={18} />
            </a>
            <a
              href="https://scholar.google.com/citations?hl=en&user=qTFjaQoAAAAJ"
              target="_self"
              rel="noopener noreferrer"
              aria-label="Visit Yumeng's Google Scholar profile"
            >
              <FaGraduationCap size={18} />
            </a>
          </div>
        </div>
      </div>

      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          marginTop: "10px",
          marginBottom: "60px",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "16px",
              fontWeight: "300",
              color: "#7C7C7C",
              lineHeight: "1.4",
              marginTop: "1vh",
            }}
          >
            I am a PhD student in Computer Science &amp; Engineering at the{" "}
            <a
              href="https://www.washington.edu/"
              target="_self"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
              className="coral-link"
            >
              University of Washington
            </a>{" "}
            advised by{" "}
            <span className="tooltip">
              <a
                href="https://faculty.washington.edu/wobbrock/"
                target="_self"
                rel="noopener noreferrer"
                style={{ textDecoration: "none" }}
                className="coral-link"
              >
                Prof. Jacob Wobbrock
              </a>
              <span className="tooltiptext">
                Professor of Information and, by courtesy, Computer Science &amp;
                Engineering at the University of Washington
              </span>
            </span>{" "}
            in the{" "}
            <a
              href="https://depts.washington.edu/acelab/"
              target="_self"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
              className="coral-link"
            >
              ACE Lab
            </a>
            . My research is in human–AI interaction and accessibility.
  
             I’m interested in creating more accessible interactive experiences and questioning the assumptions behind the ways we study them.
            
                      <br />
            <br />
            {/* {/* Previously, I was a UX research intern at Amazon studying photosensitive media accessibility and a 3× research intern at Infosys exploring human–vehicle interaction.
             */}
My ongoing collaboration with <strong>Microsoft</strong> explores the
accessibility of AI-generated code and more recently, how AI agents and human evaluators compare in identifying barriers on the web.
<br />
<br />
Previously, I was a UX research intern at <strong>Amazon</strong>,
studying interventions for bright and flashing media. I also interned at <strong>Infosys</strong>{" "}
x3, first as a UX designer and twice as a research scientist
working on adaptive in-car interactions.
            
            {/* I research the intersection of AI and accessibility. My current work
            in collaboration with <strong>Microsoft</strong> explores how large
            language models generate code and whether that code supports accessible
            web experiences. I was also a UX research intern at <strong>Amazon</strong> this summer, developing and studying interventions for bright and flashing media that informed early product decisions. This fall, I’m returning to <strong>Infosys</strong> for the third time to study adaptive in-car interaction and how autonomous vehicles can learn from passengers over time. */}
            <br />
            <br />
            I received my M.S. in computer science from{" "}
            <a
              href="https://www.brown.edu/"
              target="_self"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
              className="coral-link"
            >
              Brown University
            </a>{" "}
            where I worked with{" "}
            <span className="tooltip">
              <a
                href="https://jeffhuang.com/"
                target="_self"
                rel="noopener noreferrer"
                style={{ textDecoration: "none" }}
                className="coral-link"
              >
                Prof. Jeff Huang
              </a>
              <span className="tooltiptext">
                Associate Professor and Associate Chair of Computer Science at
                Brown University
              </span>
            </span>{" "}
            at the Brown HCI Lab, and{" "}
            <span className="tooltip">
              <a
                href="https://vivo.brown.edu/display/mparadis"
                target="_self"
                rel="noopener noreferrer"
                style={{ textDecoration: "none" }}
                className="coral-link"
              >
                Prof. Michael Paradiso
              </a>
              <span className="tooltiptext">
                Neuroscientist and Founding Director of the Center for Vision
                Research at Brown University
              </span>
            </span>{" "}
            in the neuroscience department. My B.S. is from{" "}
            <a
              href="https://www.asu.edu/"
              target="_self"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
              className="coral-link"
            >
              Arizona State University
            </a>{" "}
            where I double majored in computer science and psychology.
            <br />
            <br />
            On the side, I enjoy lurking on Discord, skateboarding, loitering at
            grocery stores, sketching{" "}
            <Link to="/comics" style={{ textDecoration: "none" }} className="coral-link">
              comic strips
            </Link>
            , and playing bass guitar.


            <div style={{ marginBottom: "20px" }} />
            <div
              style={{
                backgroundColor: "#F3F3F3",
                padding: "10px",
                borderRadius: "5px",
                margin: "10px 0",
              }}
            >
              <span style={{ fontWeight: "bold" }}>🍓 Brainstorming ~ </span>
              How can AI help make the web accessible at internet scale, and what interventions are needed to ensure its outputs and inspections reflect acces?
            </div>

            {/* <div style={{ marginBottom: "20px" }} />
            <div
              style={{
                backgroundColor: "#F3F3F3",
                padding: "10px",
                borderRadius: "5px",
                margin: "10px 0",
              }}
            >
              <span style={{ fontWeight: "bold" }}>
                <FaMicrophone
                  aria-hidden="true"
                  style={{
                    marginRight: "6px",
                    verticalAlign: "text-bottom",
                  }}
                />
                Spotlight ~{" "}
              </span>
              I was a panelist at the{" "}
              <a
                href="https://abilitysummit.event.microsoft.com/"
                target="_self"
                rel="noopener noreferrer"
                style={{ textDecoration: "none" }}
                className="coral-link"
              >
                Microsoft Ability Summit
              </a>
              {" "}discussing what it means to shift accessibility left in the age of AI-generated code.
            </div> */}

            <div style={{ marginBottom: "20px" }} />



            {/* <div
              style={{
                backgroundColor: "#F3F3F3",
                padding: "10px",
                borderRadius: "5px",
                margin: "10px 0",
              }}
            >
              <span style={{ fontWeight: "bold" }}>📣 Announcement ~ </span>
              I am seeking motivated undergraduate and master’s students
              for research opportunities (sign up{" "}
              <a
                href="https://forms.gle/ZePWd7sQqvWHHvMB6"
                target="_self"
                rel="noopener noreferrer"
                style={{ textDecoration: "none" }}
                className="coral-link"
              >
                here
              </a>{" "}
              if interested)
            </div> */}

            {/* <div style={{ marginBottom: "20px" }} /> */}

            {/* <div style={{ marginBottom: "20px" }}>
              <span style={{ fontWeight: "bold" }}> Updates </span>
            </div>
             */}

            {/* <div
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "20px",
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  backgroundColor: "rgba(117, 122, 98, 0.3)",
                  fontWeight: "bold",
                  color: "#757A62",
                  padding: "5px 10px",
                  borderRadius: "5px",
                  marginRight: "10px",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                Oct 2025
              </span>
              <span
                style={{
                  display: "inline-flex",
                  whiteSpace: "normal",
                  flex: 1,
                  alignItems: "center",
                  fontSize: "16px",
                }}
              >
                gave a lightning talk at the Open Source Accessibility Summit ˙‿˙
              </span>
            </div> */}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "20px",
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  whiteSpace: "normal",
                  flex: 1,
                  alignItems: "center",
                  fontSize: "16px",
                }}
              >
                <span>
                  <a
                    href="https://pcpartpicker.com/b/Bgy48d"
                    target="_self"
                    rel="noopener noreferrer"
                    style={{
                      textDecoration: "none",
                      fontSize: "16px",
                      color: "red",
                    }}
                    className="coral-link"
                  >
                    my pc build
                  </a>
                  {/* &nbsp;(to run heavy vision-language models + make 3d art) */}
                </span>
                <img
                  src={cat}
                  alt="A yellow cartoon cat sitting on a green bean bag, typing furiously on a red laptop positioned on its lap."
                  style={{
                    width: "40px",
                    marginLeft: "10px",
                    flexShrink: 0,
                  }}
                />
              </span>
            </div>

          </div>
        </div>
      </div>

      <div
        className="copy-right"
        style={{
          fontSize: "12px",
          color: "#7C7C7C",
          textAlign: "center",
          marginTop: "20px",
          position: "absolute",
          bottom: "10px",
          width: "100%",
          borderTop: "1px solid white",
          marginBottom: "10px",
          zIndex: "20",
        }}
      >
        Potayto Workshop by Yumeng Ma
      </div>
    </div>
  );
};

export default About;
