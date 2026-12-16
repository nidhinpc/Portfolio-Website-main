import React from "react";
import GitHubCalendar from "react-github-calendar";
import { Row } from "react-bootstrap";

function Github() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
      <h1 className="project-heading" style={{ paddingBottom: "20px" }}>
        Days I <strong className="purple">Code</strong>
      </h1>
      <GitHubCalendar
        username="nidhinpc"
        blockSize={15}
        blockMargin={5}
        colorScheme="dark"
        theme={{
          dark: ["rgba(255, 255, 255, 0.06)", "#2e1065", "#5b21b6", "#8b5cf6", "#c084fc"],
        }}
        fontSize={16}
      />
    </Row>
  );
}

export default Github;
